import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyToken } from "@/lib/auth";

function getUser(req: NextRequest) {
  const token = req.headers.get("authorization")?.replace("Bearer ", "");
  if (!token) return null;
  return verifyToken(token);
}

export async function GET(req: NextRequest) {
  const payload = getUser(req);
  if (!payload) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const user = await prisma.user.findUnique({ where: { id: payload.userId } });
  if (!user) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const txs = await prisma.transaction.findMany({
    where: { OR: [{ fromUserId: payload.userId }, { toUserId: payload.userId }] },
    orderBy: { createdAt: "desc" },
    take: 50,
    include: {
      fromUser: { select: { name: true, email: true } },
      toUser: { select: { name: true, email: true } },
    },
  });

  return NextResponse.json({ balance: user.balance, transactions: txs });
}

export async function POST(req: NextRequest) {
  const payload = getUser(req);
  if (!payload) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { action, amount, toEmail } = await req.json();

  if (action === "add") {
    if (!amount || amount <= 0) return NextResponse.json({ error: "Invalid amount" }, { status: 400 });

    const user = await prisma.user.update({
      where: { id: payload.userId },
      data: { balance: { increment: amount } },
    });
    await prisma.transaction.create({
      data: {
        type: "ADD",
        amount,
        description: `Added $${amount.toFixed(2)} to Yum Credits`,
        toUserId: payload.userId,
      },
    });
    return NextResponse.json({ balance: user.balance });
  }

  if (action === "transfer") {
    if (!toEmail || !amount || amount <= 0) {
      return NextResponse.json({ error: "Recipient email and amount are required." }, { status: 400 });
    }

    const sender = await prisma.user.findUnique({ where: { id: payload.userId } });
    if (!sender) return NextResponse.json({ error: "Sender not found" }, { status: 404 });
    if (sender.balance < amount) {
      return NextResponse.json({ error: "Insufficient balance." }, { status: 400 });
    }

    const recipient = await prisma.user.findUnique({ where: { email: toEmail } });
    if (!recipient) {
      return NextResponse.json({ error: "Recipient account not found. Check the email and try again." }, { status: 404 });
    }
    if (recipient.id === payload.userId) {
      return NextResponse.json({ error: "You can't transfer credits to yourself." }, { status: 400 });
    }

    await prisma.user.update({ where: { id: payload.userId }, data: { balance: { decrement: amount } } });
    await prisma.user.update({ where: { id: recipient.id }, data: { balance: { increment: amount } } });

    await prisma.transaction.create({
      data: {
        type: "TRANSFER_OUT",
        amount,
        description: `Transferred to ${recipient.name}`,
        fromUserId: payload.userId,
        toUserId: recipient.id,
      },
    });

    const updatedSender = await prisma.user.findUnique({ where: { id: payload.userId } });
    return NextResponse.json({ balance: updatedSender!.balance, recipientName: recipient.name });
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
