"use client";
import { useEffect, useState } from "react";

type OrderItem = { id: string; name: string; price: number; qty: number };
type Order = { id: string; restaurantName: string; createdAt: string; total: number; status: string; items: OrderItem[] };

const STATUS_COLORS: Record<string, { bg: string; color: string }> = {
  pending:   { bg: "#FFF7E6", color: "#F59E0B" },
  confirmed: { bg: "#EEF2FF", color: "#6B6CF2" },
  preparing: { bg: "#FFF0E6", color: "#F97316" },
  ready:     { bg: "#E8F5FF", color: "#0EA5E9" },
  delivered: { bg: "#E8FFE8", color: "#22C55E" },
  cancelled: { bg: "#FFF0F0", color: "#EF4444" },
};

type Props = { token: string | null };

export default function Orders({ token }: Props) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/orders", { headers: token ? { Authorization: `Bearer ${token}` } : {} })
      .then(r => r.json())
      .then(d => { setOrders(d.orders ?? []); setLoading(false); })
      .catch(() => setLoading(false));
  }, [token]);

  return (
    <div className="screen-scroll" style={{ padding: "0 20px 40px" }}>
      <div style={{ height: 54 }} />
      <h1 style={{ fontSize: 24, fontWeight: 800, margin: "0 0 4px" }}>Orders</h1>
      <p style={{ color: "var(--text-secondary)", fontSize: 14, margin: "0 0 20px" }}>Your order history.</p>

      {loading && <p style={{ color: "var(--text-muted)", textAlign: "center", marginTop: 40 }}>Loading…</p>}

      {!loading && orders.length === 0 && (
        <div style={{ textAlign: "center", marginTop: 60 }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🍽️</div>
          <div style={{ fontWeight: 700, fontSize: 17, marginBottom: 6 }}>No orders yet</div>
          <div style={{ color: "var(--text-secondary)", fontSize: 14 }}>Your order history will appear here.</div>
        </div>
      )}

      {orders.map(o => {
        const sc = STATUS_COLORS[o.status] ?? STATUS_COLORS.pending;
        const label = o.status.charAt(0).toUpperCase() + o.status.slice(1);
        const dateStr = new Date(o.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
        const shortId = o.id.slice(-6).toUpperCase();
        return (
          <div key={o.id} style={{ background: "white", borderRadius: 18, border: "1px solid var(--border)", padding: 16, marginBottom: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
              <span style={{ fontWeight: 700, fontSize: 16 }}>{o.restaurantName}</span>
              <span style={{ background: sc.bg, color: sc.color, fontSize: 12, fontWeight: 600, padding: "3px 10px", borderRadius: 10 }}>{label}</span>
            </div>
            <p style={{ fontSize: 13, color: "var(--text-secondary)", margin: "0 0 8px" }}>
              {o.items.map(i => `${i.name}${i.qty > 1 ? ` ×${i.qty}` : ""}`).join(", ")}
            </p>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{dateStr} • #{shortId}</span>
              <span style={{ fontWeight: 700, color: "var(--text-primary)" }}>${o.total.toFixed(2)}</span>
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
              <button style={{ flex: 1, padding: "9px", background: "var(--surface)", border: "none", borderRadius: 10, fontWeight: 600, fontSize: 13, cursor: "pointer", fontFamily: "inherit" }}>Reorder</button>
              <button style={{ flex: 1, padding: "9px", background: "white", border: "1px solid var(--border)", borderRadius: 10, fontWeight: 600, fontSize: 13, cursor: "pointer", fontFamily: "inherit" }}>Receipt</button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
