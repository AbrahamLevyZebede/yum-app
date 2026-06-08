"use client";
import { ArrowLeft, Minus, Plus, Trash2 } from "lucide-react";
import { MenuItem } from "@/lib/data";

type CartItem = { item: MenuItem; qty: number };

type Props = {
  cart: CartItem[];
  onQty: (id: string, delta: number) => void;
  onCheckout: () => void;
  onBack: () => void;
};

export default function Cart({ cart, onQty, onCheckout, onBack }: Props) {
  const subtotal = cart.reduce((s, c) => s + c.item.price * c.qty, 0);
  const deliveryFee = 2.49;
  const serviceFee = subtotal * 0.06;
  const total = subtotal + deliveryFee + serviceFee;

  return (
    <div className="screen slide-in" style={{ display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 20px 16px", borderBottom: "1px solid var(--border)" }}>
        <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", padding: 4 }}>
          <ArrowLeft size={22} />
        </button>
        <span style={{ fontWeight: 700, fontSize: 18 }}>Cart</span>
        <button
          onClick={() => cart.forEach(c => onQty(c.item.id, -99))}
          style={{ background: "none", border: "none", cursor: "pointer", padding: 4, color: "var(--text-muted)" }}
        >
          <Trash2 size={20} />
        </button>
      </div>

      <div className="screen-scroll" style={{ padding: "16px 20px" }}>
        {/* Items */}
        <div style={{ background: "white", borderRadius: 18, border: "1px solid var(--border)", padding: 16, marginBottom: 16 }}>
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 14 }}>Items</div>

          {/* Delivery/Pickup toggle */}
          <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
            {["Delivery", "Pickup"].map((t, i) => (
              <div key={t} style={{ width: 60, height: 60, borderRadius: 14, border: i === 0 ? "2px solid var(--primary)" : "2px solid var(--border)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4, cursor: "pointer" }}>
                {i === 0 ? (
                  <div style={{ width: 20, height: 20, borderRadius: "50%", border: "2px solid var(--primary)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--primary)" }} />
                  </div>
                ) : (
                  <div style={{ width: 20, height: 20, borderRadius: "50%", border: "2px solid var(--border)" }} />
                )}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={i === 0 ? "var(--primary)" : "var(--text-muted)"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {i === 0 ? <><path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3m4 0h1a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-1"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></> : <><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></>}
                </svg>
              </div>
            ))}
          </div>

          {cart.length === 0 ? (
            <p style={{ color: "var(--text-muted)", textAlign: "center", padding: "24px 0" }}>Your cart is empty.</p>
          ) : (
            cart.map(({ item, qty }) => (
              <div key={item.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderTop: "1px solid var(--border)" }}>
                <img src={item.image} alt={item.name} style={{ width: 60, height: 60, borderRadius: 10, objectFit: "cover", flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{item.name}</div>
                  <div style={{ color: "var(--text-secondary)", fontSize: 13 }}>${item.price.toFixed(2)} each</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 8 }}>
                    <button onClick={() => onQty(item.id, -1)} style={{ width: 28, height: 28, borderRadius: 8, border: "1px solid var(--border)", background: "white", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Minus size={14} />
                    </button>
                    <span style={{ fontWeight: 700, fontSize: 15, minWidth: 20, textAlign: "center" }}>{qty}</span>
                    <button onClick={() => onQty(item.id, 1)} style={{ width: 28, height: 28, borderRadius: 8, border: "1px solid var(--border)", background: "white", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>${(item.price * qty).toFixed(2)}</div>
              </div>
            ))
          )}
        </div>

        {/* Summary */}
        <div style={{ background: "white", borderRadius: 18, border: "1px solid var(--border)", padding: 16, marginBottom: 16 }}>
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 12 }}>Summary</div>
          {[
            ["Subtotal", `$${subtotal.toFixed(2)}`],
            ["Delivery fee", `$${deliveryFee.toFixed(2)}`],
            ["Service fee", `$${serviceFee.toFixed(2)}`],
          ].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: "var(--text-secondary)", marginBottom: 8 }}>
              <span>{k}</span><span>{v}</span>
            </div>
          ))}
          <div style={{ borderTop: "1px solid var(--border)", paddingTop: 10, marginTop: 4, display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: 16 }}>
            <span>Total</span><span>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div style={{ padding: "12px 20px 24px", borderTop: "1px solid var(--border)", flexShrink: 0 }}>
        <button className="btn-primary" onClick={onCheckout} disabled={cart.length === 0}>
          Checkout →
        </button>
      </div>
    </div>
  );
}
