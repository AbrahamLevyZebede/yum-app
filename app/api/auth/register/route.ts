import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword, signToken, generateReferralCode } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const { name, email, password, referralCode } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json({ error: "Name, email and password are required." }, { status: 400 });
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
    }

    let usedReferral: string | undefined;
    let bonusBalance = 0;

    if (referralCode?.trim()) {
      const referrer = await prisma.user.findUnique({ where: { referralCode: referralCode.trim().toUpperCase() } });
      if (referrer) {
        usedReferral = referralCode.trim().toUpperCase();
        bonusBalance = 10;
        await prisma.user.update({ where: { id: referrer.id }, data: { balance: { increment: 10 } } });
        await prisma.transaction.create({
          data: {
            type: "REFERRAL_BONUS",
            amount: 10,
            description: `Referral bonus — ${name} joined with your code`,
            toUserId: referrer.id,
          },
        });
      }
    }

    const passwordHash = await hashPassword(password);
    const myCode = generateReferralCode(name);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
        referralCode: myCode,
        usedReferral,
        balance: bonusBalance,
      },
    });

    if (bonusBalance > 0) {
      await prisma.transaction.create({
        data: {
          type: "REFERRAL_BONUS",
          amount: bonusBalance,
          description: "Welcome bonus — joined with referral code",
          toUserId: user.id,
        },
      });
    }

    const token = signToken({ userId: user.id, email: user.email, name: user.name });

    return NextResponse.json({
      token,
      user: { id: user.id, name: user.name, email: user.email, balance: user.balance, referralCode: myCode },
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
