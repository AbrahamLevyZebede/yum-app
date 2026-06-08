import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { dbMenuToApp, checkAdmin } from "@/lib/restaurantUtils";

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!checkAdmin(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id: restaurantId } = await params;
  const { name, description, price, image, popular } = await req.json();
  if (!name || price === undefined) return NextResponse.json({ error: "name and price required" }, { status: 400 });
  const item = await prisma.menuItem.create({
    data: { restaurantId, name, description: description ?? "", price: Number(price), image: image ?? "", popular: !!popular },
  });
  return NextResponse.json({ item: dbMenuToApp(item) }, { status: 201 });
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!checkAdmin(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id: restaurantId } = await params;
  const { itemId, name, description, price, image, popular } = await req.json();
  if (!itemId) return NextResponse.json({ error: "itemId required" }, { status: 400 });
  const item = await prisma.menuItem.update({
    where: { id: itemId, restaurantId },
    data: { ...(name !== undefined && { name }), ...(description !== undefined && { description }), ...(price !== undefined && { price: Number(price) }), ...(image !== undefined && { image }), ...(popular !== undefined && { popular: !!popular }) },
  });
  return NextResponse.json({ item: dbMenuToApp(item) });
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!checkAdmin(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id: restaurantId } = await params;
  const url = new URL(req.url);
  const itemId = url.searchParams.get("itemId");
  if (!itemId) return NextResponse.json({ error: "itemId required" }, { status: 400 });
  await prisma.menuItem.deleteMany({ where: { id: itemId, restaurantId } });
  return NextResponse.json({ ok: true });
}
