"use client";
import { useState, useEffect } from "react";
import { Map, Star } from "lucide-react";
import { categories, Restaurant } from "@/lib/data";

type Props = { onRestaurant: (r: Restaurant) => void };

const filters = ["Open now", "Delivery", "Any price", "Recommended"];

export default function Explore({ onRestaurant }: Props) {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);

  useEffect(() => {
    fetch("/api/restaurants").then(r => r.json()).then(d => setRestaurants(d.restaurants ?? []));
  }, []);

  const toggleFilter = (f: string) =>
    setActiveFilters(prev => prev.includes(f) ? prev.filter(x => x !== f) : [...prev, f]);

  const filtered = restaurants.filter(r => {
    const matchCat = category === "All" || r.cuisine.some(c => c.toLowerCase().includes(category.toLowerCase()));
    const matchSearch = !search || r.name.toLowerCase().includes(search.toLowerCase()) || r.cuisine.join(" ").toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="screen" style={{ display: "flex", flexDirection: "column" }}>
      <div className="screen-scroll">
        {/* Header */}
        <div style={{ padding: "20px 20px 0", display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800, margin: "0 0 2px" }}>Explore</h1>
            <p style={{ fontSize: 13, color: "var(--text-secondary)", margin: 0 }}>Find restaurants, filter, and compare.</p>
          </div>
          <button style={{ width: 44, height: 44, borderRadius: 14, background: "var(--surface)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", marginTop: 2 }}>
            <Map size={18} color="var(--text-primary)" />
          </button>
        </div>

        {/* Search */}
        <div style={{ padding: "16px 20px 0" }}>
          <input
            className="yum-input"
            type="text"
            placeholder="Restaurant or cuisine"
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ background: "var(--surface)" }}
          />
        </div>

        {/* Category pills */}
        <div style={{ padding: "12px 0", overflowX: "auto", display: "flex", gap: 8, paddingLeft: 20, paddingRight: 20 }}>
          {categories.map(c => (
            <button key={c} className={`cat-pill${category === c ? " active" : ""}`} onClick={() => setCategory(c)}>{c}</button>
          ))}
        </div>

        {/* Filter pills */}
        <div style={{ padding: "0 20px 12px", display: "flex", gap: 8, flexWrap: "wrap" }}>
          {filters.map(f => (
            <button
              key={f}
              onClick={() => toggleFilter(f)}
              style={{
                padding: "8px 14px",
                borderRadius: 22,
                fontSize: 13,
                fontWeight: 500,
                border: "1.5px solid",
                borderColor: activeFilters.includes(f) ? "var(--primary)" : "var(--border)",
                background: activeFilters.includes(f) ? "var(--primary-light)" : "white",
                color: activeFilters.includes(f) ? "var(--primary)" : "var(--text-secondary)",
                cursor: "pointer",
                fontFamily: "inherit",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              {f === "Open now" && "🕐 "}
              {f === "Delivery" && "🚴 "}
              {f === "Any price" && "💳 "}
              {f === "Recommended" && "↕ "}
              {f}
            </button>
          ))}
        </div>

        <div style={{ padding: "0 20px 8px" }}>
          <span style={{ fontSize: 13, color: "var(--text-secondary)", fontWeight: 500 }}>{filtered.length} results</span>
        </div>

        {/* Restaurant list */}
        <div style={{ padding: "0 20px 24px", display: "flex", flexDirection: "column", gap: 16 }}>
          {filtered.map(r => (
            <ExploreCard key={r.id} restaurant={r} onClick={() => onRestaurant(r)} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ExploreCard({ restaurant: r, onClick }: { restaurant: Restaurant; onClick: () => void }) {
  return (
    <div onClick={onClick} style={{ borderRadius: 18, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.08)", cursor: "pointer", background: "white" }}>
      <div style={{ position: "relative", height: 180 }}>
        <img src={r.image} alt={r.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        {r.cashback && (
          <div style={{ position: "absolute", top: 10, right: 10 }}>
            <span className="badge-cashback">20% Back</span>
          </div>
        )}
      </div>
      <div style={{ padding: "14px 16px 16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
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
          <span>• {r.deliveryTime} min</span>
          <span>• {r.distance}</span>
        </div>
      </div>
    </div>
  );
}
