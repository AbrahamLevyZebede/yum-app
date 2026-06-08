import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { dbToApp, ensureSeeded, checkAdmin } from "@/lib/restaurantUtils";

export async function GET() {
  await ensureSeeded();
  const rows = await prisma.restaurant.findMany({
    where: { active: true },
    include: { menuItems: true },
    orderBy: { createdAt: "asc" },
  });
  return NextResponse.json({ restaurants: rows.map(dbToApp) });
}

export async function POST(req: Request) {
  if (!checkAdmin(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const { name, cuisine, rating, reviews, deliveryTime, distance, priceLevel, cashback, address, hours, deliveryFee, image } = body;
  if (!name) return NextResponse.json({ error: "Name is required" }, { status: 400 });
  const r = await prisma.restaurant.create({
    data: {
      name,
      cuisine: JSON.stringify(Array.isArray(cuisine) ? cuisine : (cuisine ?? "").split(",").map((s: string) => s.trim()).filter(Boolean)),
      rating: Number(rating) || 0,
      reviews: Number(reviews) || 0,
      deliveryTime: Number(deliveryTime) || 30,
      distance: distance ?? "",
      priceLevel: priceLevel ?? "$$",
      cashback: !!cashback,
      address: address ?? "",
      hours: hours ?? "",
      deliveryFee: Number(deliveryFee) || 0,
      image: image ?? "",
      active: true,
      updatedAt: new Date(),
    },
    include: { menuItems: true },
  });
  return NextResponse.json({ restaurant: dbToApp(r) }, { status: 201 });
}
