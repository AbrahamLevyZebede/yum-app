import { restaurants as seedData } from "./data";
import { prisma } from "./prisma";

export type AppRestaurant = {
  id: string;
  name: string;
  cuisine: string[];
  rating: number;
  reviews: number;
  deliveryTime: number;
  distance: string;
  priceLevel: string;
  cashback: boolean;
  address: string;
  hours: string;
  deliveryFee: number;
  image: string;
  active: boolean;
  menu: AppMenuItem[];
};

export type AppMenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  popular: boolean;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function dbToApp(r: any): AppRestaurant {
  return {
    id: r.id,
    name: r.name,
    cuisine: parseCuisine(r.cuisine),
    rating: r.rating,
    reviews: r.reviews,
    deliveryTime: r.deliveryTime,
    distance: r.distance,
    priceLevel: r.priceLevel,
    cashback: !!r.cashback,
    address: r.address,
    hours: r.hours,
    deliveryFee: r.deliveryFee,
    image: r.image,
    active: !!r.active,
    menu: (r.menuItems ?? []).map(dbMenuToApp),
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function dbMenuToApp(m: any): AppMenuItem {
  return {
    id: m.id,
    name: m.name,
    description: m.description,
    price: m.price,
    image: m.image,
    popular: !!m.popular,
  };
}

function parseCuisine(v: unknown): string[] {
  if (Array.isArray(v)) return v;
  try { return JSON.parse(v as string); } catch { return []; }
}

export async function ensureSeeded() {
  const count = await prisma.restaurant.count();
  if (count > 0) return;
  for (const r of seedData) {
    await prisma.restaurant.create({
      data: {
        id: r.id,
        name: r.name,
        cuisine: JSON.stringify(r.cuisine),
        rating: r.rating,
        reviews: r.reviews,
        deliveryTime: r.deliveryTime,
        distance: r.distance,
        priceLevel: r.priceLevel,
        cashback: r.cashback,
        address: r.address,
        hours: r.hours,
        deliveryFee: r.deliveryFee,
        image: r.image,
        active: true,
        updatedAt: new Date(),
        menuItems: {
          create: r.menu.map(m => ({
            id: m.id,
            name: m.name,
            description: m.description,
            price: m.price,
            image: m.image,
            popular: m.popular ?? false,
          })),
        },
      },
    });
  }
}

export function checkAdmin(req: Request): boolean {
  const key = req.headers.get("x-admin-key");
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) return false;
  return key === pw;
}
