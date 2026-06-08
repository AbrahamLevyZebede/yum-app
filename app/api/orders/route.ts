import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyToken } from "@/lib/auth";
import { checkAdmin } from "@/lib/restaurantUtils";

export async function GET(req: Request) {
  const url = new URL(req.url);

  // Admin: list all orders (optionally filtered by restaurantId)
  if (checkAdmin(req)) {
    const restaurantId = url.searchParams.get("restaurantId");
    const orders = await prisma.order.findMany({
      where: restaurantId ? { restaurantId } : undefined,
      include: { items: true, user: { select: { name: true, email: true } } },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ orders });
  }

  // User: list their own orders
  const auth = req.headers.get("Authorization");
  const token = auth?.replace("Bearer ", "");
  if (!token) return NextResponse.json({ orders: [] });
  try {
    const payload = verifyToken(token);
    if (!payload) return NextResponse.json({ orders: [] });
    const orders = await prisma.order.findMany({
      where: { userId: payload.userId },
      include: { items: true },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ orders });
  } catch {
    return NextResponse.json({ orders: [] });
  }
}

export async function POST(req: Request) {
  const body = await req.json();
  const { restaurantId, restaurantName, items, subtotal, deliveryFee, serviceFee, total, address, notes, payment } = body;
  if (!restaurantId || !items?.length) return NextResponse.json({ error: "Missing required fields" }, { status: 400 });

  // Optionally attach userId from token
  let userId: string | null = null;
  const auth = req.headers.get("Authorization");
  const token = auth?.replace("Bearer ", "");
  if (token) {
    try { userId = verifyToken(token)?.userId ?? null; } catch { /* anonymous order */ }
  }

  const order = await prisma.order.create({
    data: {
      userId,
      restaurantId,
      restaurantName,
      status: "pending",
      subtotal: Number(subtotal),
      deliveryFee: Number(deliveryFee),
      serviceFee: Number(serviceFee),
      total: Number(total),
      address: address ?? "",
      notes: notes ?? "",
      payment: payment ?? "yum",
      updatedAt: new Date(),
      items: {
        create: items.map((i: { menuItemId: string; name: string; price: number; qty: number }) => ({
          menuItemId: i.menuItemId ?? "",
          name: i.name,
          price: Number(i.price),
          qty: Number(i.qty),
        })),
      },
    },
    include: { items: true },
  });
  return NextResponse.json({ order }, { status: 201 });
}
