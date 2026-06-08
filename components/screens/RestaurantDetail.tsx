"use client";
import { useState } from "react";
import { ArrowLeft, Clock, Heart, MapPin, Bike, Plus, Share2, Star } from "lucide-react";
import { Restaurant, MenuItem } from "@/lib/data";

type CartItem = { item: MenuItem; qty: number };

type Props = {
  restaurant: Restaurant;
  cart: CartItem[];
  onAddToCart: (item: MenuItem) => void;
  onCart: () => void;
  onBack: () => void;
};

export default function RestaurantDetail({ restaurant: r, cart, onAddToCart, onCart, onBack }: Props) {
  const cartCount = cart.reduce((s, c) => s + c.qty, 0);
  const cartTotal = cart.reduce((s, c) => s + c.item.price * c.qty, 0);
  const [search, setSearch] = useState("");
  const popular = r.menu.filter(i => i.popular);

  const menuItems = search
    ? r.menu.filter(i => i.name.toLowerCase().includes(search.toLowerCase()))
    : r.menu;

  return (
    <div className="screen" style={{ display: "flex", flexDirection: "column" }}>
      <div className="screen-scroll">
        {/* Hero image */}
        <div style={{ position: "relative", height: 240 }}>
          <img src={r.image} alt={r.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, transparent 60%)" }} />
          <button onClick={onBack} style={{ position: "absolute", top: 16, left: 16, width: 38, height: 38, borderRadius: 12, background: "rgba(255,255,255,0.9)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <ArrowLeft size={18} />
          </button>
          <div style={{ position: "absolute", top: 16, right: 16, display: "flex", gap: 8 }}>
            <button style={{ width: 38, height: 38, borderRadius: 12, background: "rgba(255,255,255,0.9)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><Heart size={17} /></button>
            <button style={{ width: 38, height: 38, borderRadius: 12, background: "rgba(255,255,255,0.9)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><Share2 size={17} /></button>
          </div>
          {r.cashback && (
            <div style={{ position: "absolute", bottom: 12, left: 16 }}>
              <span style={{ background: "var(--green)", color: "white", fontSize: 13, fontWeight: 700, padding: "6px 14px", borderRadius: 20 }}>
                20% cashback with Yum Credits
              </span>
            </div>
          )}
        </div>

        <div style={{ padding: "20px 20px 0" }}>
          {/* Restaurant info */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
            <h1 style={{ fontSize: 24, fontWeight: 800, margin: 0 }}>{r.name}</h1>
            <span style={{ color: "var(--text-muted)", fontSize: 16, fontWeight: 500, marginTop: 4 }}>{r.priceLevel}</span>
          </div>
          <p style={{ color: "var(--text-secondary)", fontSize: 14, margin: "0 0 10px" }}>{r.cuisine.join(" • ")}</p>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <Star size={14} fill="var(--primary)" color="var(--primary)" />
              <span style={{ fontWeight: 700, fontSize: 14 }}>{r.rating}</span>
              <span style={{ color: "var(--text-secondary)", fontSize: 13 }}>({r.reviews.toLocaleString()})</span>
            </div>
            <span style={{ color: "var(--text-muted)" }}>•</span>
            <span style={{ fontSize: 13, color: "var(--text-secondary)" }}>{r.deliveryTime} min</span>
            <span style={{ color: "var(--text-muted)" }}>•</span>
            <span style={{ fontSize: 13, color: "var(--text-secondary)" }}>{r.distance}</span>
            <span style={{ color: "var(--text-muted)" }}>•</span>
            <span style={{ background: "var(--primary-light)", color: "var(--primary)", fontSize: 12, fontWeight: 600, padding: "3px 10px", borderRadius: 12 }}>Open</span>
          </div>

          {/* Info card */}
          <div style={{ background: "var(--surface)", borderRadius: 16, padding: "16px", marginBottom: 20 }}>
            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 12 }}>Info</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: "var(--text-secondary)" }}>
                <MapPin size={16} color="var(--text-muted)" />
                <span style={{ fontWeight: 600, color: "var(--text-primary)" }}>{r.address}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: "var(--text-secondary)" }}>
                <Clock size={16} color="var(--text-muted)" />
                <span style={{ fontWeight: 600, color: "var(--text-primary)" }}>Today {r.hours}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: "var(--text-secondary)" }}>
                <Bike size={16} color="var(--text-muted)" />
                <span style={{ fontWeight: 600, color: "var(--text-primary)" }}>Delivery fee ${r.deliveryFee.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Menu */}
          <div style={{ fontWeight: 800, fontSize: 20, marginBottom: 4 }}>Menu</div>
          <div style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 12 }}>Search in menu</div>
          <input
            className="yum-input"
            type="text"
            placeholder={'Try “ceviche” or “pizza”'}
            value={search}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
            style={{ background: "var(--surface)", marginBottom: 20 }}
          />

          {!search && popular.length > 0 && (
            <MenuSection title="Popular" count={popular.length} items={popular} cart={cart} onAdd={onAddToCart} />
          )}

          {!search && (
            <MenuSection title="All items" count={r.menu.length} items={r.menu} cart={cart} onAdd={onAddToCart} />
          )}

          {search && (
            <MenuSection title="Results" count={menuItems.length} items={menuItems} cart={cart} onAdd={onAddToCart} />
          )}

          <div style={{ height: 100 }} />
        </div>
      </div>

      {/* Sticky bottom cart bar */}
      <div style={{ padding: "12px 20px", borderTop: "1px solid var(--border)", background: "white", flexShrink: 0 }}>
        {cartCount > 0 ? (
          <button className="btn-primary" onClick={onCart}>
            <span style={{ background: "rgba(255,255,255,0.25)", borderRadius: 8, padding: "2px 8px", fontSize: 14, fontWeight: 700 }}>{cartCount}</span>
            View cart — ${cartTotal.toFixed(2)}
          </button>
        ) : (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 4 }}>Your cart</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Add items to start your order</div>
          </div>
        )}
      </div>
    </div>
  );
}

function MenuSection({ title, count, items, cart, onAdd }: { title: string; count: number; items: MenuItem[]; cart: { item: MenuItem; qty: number }[]; onAdd: (i: MenuItem) => void }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <span style={{ fontWeight: 700, fontSize: 17 }}>{title}</span>
        <span style={{ color: "var(--text-muted)", fontSize: 13 }}>{count} items</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {items.map(item => {
          const inCart = cart.find(c => c.item.id === item.id)?.qty ?? 0;
          return (
            <div key={item.id} style={{ display: "flex", gap: 12, background: "white", borderRadius: 16, border: "1px solid var(--border)", padding: "12px" }}>
              <img src={item.image} alt={item.name} style={{ width: 72, height: 72, borderRadius: 12, objectFit: "cover", flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
                  <span style={{ fontWeight: 700, fontSize: 15 }}>{item.name}</span>
                  <span style={{ fontWeight: 700, fontSize: 15 }}>${item.price.toFixed(2)}</span>
                </div>
                <p style={{ fontSize: 13, color: "var(--text-secondary)", margin: "0 0 10px", lineHeight: 1.4 }}>{item.description}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  {item.popular && <span className="tag" style={{ fontSize: 11 }}>Popular</span>}
                  <button
                    onClick={() => onAdd(item)}
                    style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 4, background: "var(--primary)", color: "white", border: "none", borderRadius: 10, padding: "6px 14px", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}
                  >
                    <Plus size={14} />
                    {inCart > 0 ? `Add (${inCart})` : "Add"}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
