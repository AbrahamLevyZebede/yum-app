"use client";
import { useState, useEffect } from "react";
import { Bell, ChevronDown, Menu, Star, Zap } from "lucide-react";
import { categories, Restaurant } from "@/lib/data";
import { AuthUser } from "@/lib/useAuth";

type Props = {
  user: AuthUser | null;
  onRestaurant: (r: Restaurant) => void;
  onDrawer: () => void;
  onAddress: () => void;
};

export default function Home({ user, onRestaurant, onDrawer, onAddress }: Props) {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);

  useEffect(() => {
    fetch("/api/restaurants").then(r => r.json()).then(d => setRestaurants(d.restaurants ?? []));
  }, []);

  const filtered = restaurants.filter(r => {
    const matchCat = category === "All" || r.cuisine.some(c => c.toLowerCase().includes(category.toLowerCase()));
    const matchSearch = !search || r.name.toLowerCase().includes(search.toLowerCase()) || r.cuisine.join(" ").toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const featured = filtered.filter(r => r.cashback).slice(0, 5);
  const popular = filtered.slice(0, 4);

  const deliveryLabel = user?.defaultAddress
    ? `${user.defaultAddress.street}${user.defaultAddress.apt ? `, ${user.defaultAddress.apt}` : ""}`
    : "Panama City, Panama";

  return (
    <div className="screen" style={{ display: "flex", flexDirection: "column" }}>
      <div className="screen-scroll">
        {/* Status bar spacer */}
        <div style={{ height: 54 }} />

        {/* Header */}
        <div style={{ padding: "0 20px", display: "flex", alignItems: "center", gap: 12 }}>
          <button onClick={onDrawer} style={{ width: 40, height: 40, borderRadius: 13, background: "var(--surface)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Menu size={18} color="var(--text-primary)" />
          </button>
          <button
            onClick={onAddress}
            style={{ flex: 1, background: "none", border: "none", cursor: "pointer", textAlign: "left", padding: 0, fontFamily: "inherit" }}
          >
            <div style={{ fontSize: 12, color: "var(--text-muted)", fontWeight: 500 }}>Delivering to</div>
            <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 1 }}>
              <span style={{ fontSize: 14, fontWeight: 700, color: "var(--text-primary)" }}>📍 {deliveryLabel}</span>
              <ChevronDown size={15} color="var(--primary)" />
            </div>
          </button>
          <button style={{ width: 40, height: 40, borderRadius: 13, background: "var(--surface)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", flexShrink: 0 }}>
            <Bell size={18} color="var(--text-primary)" />
          </button>
        </div>

        {/* Search */}
        <div style={{ padding: "18px 20px 0" }}>
          <h2 style={{ fontSize: 22, fontWeight: 800, margin: "0 0 12px", letterSpacing: -0.3 }}>
            What would you like today?
          </h2>
          <input
            className="yum-input"
            type="text"
            placeholder="Restaurant, cuisine, or dish"
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ background: "var(--surface)" }}
          />
        </div>

        {/* Categories */}
        <div style={{ padding: "14px 0", overflowX: "auto", display: "flex", gap: 8, paddingLeft: 20, paddingRight: 20 }}>
          {categories.map(c => (
            <button key={c} className={`cat-pill${category === c ? " active" : ""}`} onClick={() => setCategory(c)}>{c}</button>
          ))}
        </div>

        {/* Featured */}
        {featured.length > 0 && (
          <div style={{ padding: "0 20px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
              <span style={{ fontWeight: 700, fontSize: 17 }}>Featured</span>
              <button style={{ background: "none", border: "none", color: "var(--primary)", fontWeight: 600, fontSize: 14, cursor: "pointer" }}>See all</button>
            </div>
            <div style={{ display: "flex", gap: 14, overflowX: "auto", paddingBottom: 4 }}>
              {featured.map(r => (
                <RestaurantCardSmall key={r.id} restaurant={r} onClick={() => onRestaurant(r)} />
              ))}
            </div>
          </div>
        )}

        {/* Popular */}
        <div style={{ padding: "20px 20px 24px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
            <span style={{ fontWeight: 700, fontSize: 17 }}>Popular near you</span>
            <div style={{ display: "flex", alignItems: "center", gap: 4, color: "var(--primary)", fontSize: 13, fontWeight: 600 }}>
              <Zap size={14} /> Fast delivery
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {popular.map(r => (
              <RestaurantCardLarge key={r.id} restaurant={r} onClick={() => onRestaurant(r)} />
            ))}
          </div>
        </div>

        {/* Bottom safe area */}
        <div style={{ height: 24 }} />
      </div>
    </div>
  );
}

function RestaurantCardSmall({ restaurant: r, onClick }: { restaurant: Restaurant; onClick: () => void }) {
  return (
    <div onClick={onClick} style={{ flexShrink: 0, width: 200, borderRadius: 18, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.08)", cursor: "pointer", background: "white" }}>
      <div style={{ position: "relative", height: 120 }}>
        <img src={r.image} alt={r.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} loading="lazy" />
        {r.cashback && <div style={{ position: "absolute", top: 8, left: 8 }}><span className="badge-cashback">20% Back</span></div>}
      </div>
      <div style={{ padding: "10px 12px 14px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
          <span style={{ fontWeight: 700, fontSize: 14 }}>{r.name}</span>
          <span style={{ color: "var(--text-muted)", fontSize: 13 }}>{r.priceLevel}</span>
        </div>
        <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 6 }}>
          {r.cuisine.map(c => <span key={c} className="tag" style={{ fontSize: 11 }}>{c}</span>)}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 3, fontSize: 12, color: "var(--text-secondary)" }}>
          <Star size={11} fill="var(--primary)" color="var(--primary)" />
          <span style={{ fontWeight: 600, color: "var(--text-primary)" }}>{r.rating}</span>
          <span>• {r.deliveryTime}m • {r.distance}</span>
        </div>
      </div>
    </div>
  );
}

function RestaurantCardLarge({ restaurant: r, onClick }: { restaurant: Restaurant; onClick: () => void }) {
  return (
    <div onClick={onClick} style={{ borderRadius: 18, overflow: "hidden", boxShadow: "0 2px 14px rgba(0,0,0,0.08)", cursor: "pointer", background: "white" }}>
      <div style={{ position: "relative", height: 180 }}>
        <img src={r.image} alt={r.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} loading="lazy" />
        {r.cashback && <div style={{ position: "absolute", top: 10, right: 10 }}><span className="badge-cashback">20% Back</span></div>}
      </div>
      <div style={{ padding: "14px 16px 16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ fontWeight: 700, fontSize: 16 }}>{r.name}</span>
          <span style={{ color: "var(--text-muted)", fontSize: 14 }}>{r.priceLevel}</span>
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>
          {r.cuisine.map(c => <span key={c} className="tag">{c}</span>)}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 13, color: "var(--text-secondary)" }}>
          <Star size={13} fill="var(--primary)" color="var(--primary)" />
          <span style={{ fontWeight: 600, color: "var(--text-primary)" }}>{r.rating}</span>
          <span>({r.reviews.toLocaleString()})</span>
          <span>• {r.deliveryTime} min • {r.distance}</span>
        </div>
      </div>
    </div>
  );
}
