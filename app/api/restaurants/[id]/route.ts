import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { dbToApp, checkAdmin } from "@/lib/restaurantUtils";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const r = await prisma.restaurant.findUnique({ where: { id }, include: { menuItems: true } });
  if (!r) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ restaurant: dbToApp(r) });
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!checkAdmin(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const body = await req.json();
  const { name, cuisine, rating, reviews, deliveryTime, distance, priceLevel, cashback, address, hours, deliveryFee, image, active } = body;
  const r = await prisma.restaurant.update({
    where: { id },
    data: {
      ...(name !== undefined && { name }),
      ...(cuisine !== undefined && { cuisine: JSON.stringify(Array.isArray(cuisine) ? cuisine : cuisine.split(",").map((s: string) => s.trim()).filter(Boolean)) }),
      ...(rating !== undefined && { rating: Number(rating) }),
      ...(reviews !== undefined && { reviews: Number(reviews) }),
      ...(deliveryTime !== undefined && { deliveryTime: Number(deliveryTime) }),
      ...(distance !== undefined && { distance }),
      ...(priceLevel !== undefined && { priceLevel }),
      ...(cashback !== undefined && { cashback: !!cashback }),
      ...(address !== undefined && { address }),
      ...(hours !== undefined && { hours }),
      ...(deliveryFee !== undefined && { deliveryFee: Number(deliveryFee) }),
      ...(image !== undefined && { image }),
      ...(active !== undefined && { active: !!active }),
      updatedAt: new Date(),
    },
    include: { menuItems: true },
  });
  return NextResponse.json({ restaurant: dbToApp(r) });
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!checkAdmin(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  await prisma.restaurant.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
