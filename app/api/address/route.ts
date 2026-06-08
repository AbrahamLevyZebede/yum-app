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

  const addresses = await prisma.address.findMany({ where: { userId: payload.userId }, orderBy: { isDefault: "desc" } });
  return NextResponse.json({ addresses });
}

export async function POST(req: NextRequest) {
  const payload = getUser(req);
  if (!payload) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { street, apt, city, label, isDefault } = await req.json();
  if (!street) return NextResponse.json({ error: "Street is required." }, { status: 400 });

  if (isDefault) {
    await prisma.address.updateMany({ where: { userId: payload.userId }, data: { isDefault: false } });
  }

  const address = await prisma.address.create({
    data: { userId: payload.userId, street, apt, city: city || "Panama City", label: label || "Home", isDefault: isDefault ?? true },
  });

  return NextResponse.json({ address });
}

export async function PUT(req: NextRequest) {
  const payload = getUser(req);
  if (!payload) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id, street, apt, city, label, isDefault } = await req.json();
  if (!id) return NextResponse.json({ error: "Address id required." }, { status: 400 });

  if (isDefault) {
    await prisma.address.updateMany({ where: { userId: payload.userId }, data: { isDefault: false } });
  }

  const address = await prisma.address.update({
    where: { id },
    data: { street, apt, city, label, isDefault },
  });

  return NextResponse.json({ address });
}
