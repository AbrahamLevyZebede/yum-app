"use client";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { MenuItem } from "@/lib/data";
import { AuthUser } from "@/lib/useAuth";

type CartItem = { item: MenuItem; qty: number };

type Props = {
  cart: CartItem[];
  user: AuthUser | null;
  restaurantId: string;
  restaurantName: string;
  token: string | null;
  onPlaceOrder: () => void;
  onBack: () => void;
};

const paymentMethods = [
  { id: "card", label: "Card", sub: "Visa •••• 4242 (mocked)", icon: "💳" },
  { id: "apple", label: "Apple Pay", sub: "Fast checkout (mocked)", icon: "🍎" },
  { id: "cash", label: "Cash", sub: "Pay on delivery (mocked)", icon: "💵" },
  { id: "yum", label: "Yum Credits", sub: "Earn 20% cashback", icon: "✨" },
];

export default function Checkout({ cart, user, restaurantId, restaurantName, token, onPlaceOrder, onBack }: Props) {
  const [payment, setPayment] = useState("yum");
  const [address, setAddress] = useState(user?.defaultAddress?.street || "123 Avenida Balboa");
  const [apt, setApt] = useState(user?.defaultAddress?.apt || "");
  const [instructions, setInstructions] = useState("");
  const [placing, setPlacing] = useState(false);

  const subtotal = cart.reduce((s, c) => s + c.item.price * c.qty, 0);
  const deliveryFee = 2.49;
  const serviceFee = parseFloat((subtotal * 0.06).toFixed(2));
  const total = subtotal + deliveryFee + serviceFee;

  const handlePlaceOrder = async () => {
    setPlacing(true);
    try {
      await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: JSON.stringify({
          restaurantId,
          restaurantName,
          items: cart.map(c => ({ menuItemId: c.item.id, name: c.item.name, price: c.item.price, qty: c.qty })),
          subtotal,
          deliveryFee,
          serviceFee,
          total,
          address: `${address}${apt ? `, ${apt}` : ""}`,
          notes: instructions,
          payment,
        }),
      });
    } catch { /* best-effort */ }
    setPlacing(false);
    onPlaceOrder();
  };

  return (
    <div className="screen slide-in" style={{ display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "20px 20px 16px", position: "relative", borderBottom: "1px solid var(--border)" }}>
        <button onClick={onBack} style={{ position: "absolute", left: 16, background: "none", border: "none", cursor: "pointer", padding: 4 }}>
          <ArrowLeft size={22} />
        </button>
        <span style={{ fontWeight: 700, fontSize: 18 }}>Checkout</span>
      </div>

      <div className="screen-scroll" style={{ padding: "16px 20px" }}>
        {/* Fulfillment */}
        <div style={{ background: "white", borderRadius: 18, border: "1px solid var(--border)", padding: 16, marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <span style={{ fontWeight: 700, fontSize: 15 }}>Fulfillment</span>
            <span style={{ background: "var(--primary-light)", color: "var(--primary)", fontSize: 13, fontWeight: 600, padding: "4px 12px", borderRadius: 12 }}>Delivery</span>
          </div>
          <label style={{ fontSize: 13, color: "var(--text-secondary)", fontWeight: 500, display: "block", marginBottom: 6 }}>Address</label>
          <input className="yum-input" value={address} onChange={e => setAddress(e.target.value)} style={{ marginBottom: 10 }} />
          <label style={{ fontSize: 13, color: "var(--text-secondary)", fontWeight: 500, display: "block", marginBottom: 6 }}>Apartment / Suite (optional)</label>
          <input className="yum-input" value={apt} onChange={e => setApt(e.target.value)} />
        </div>

        {/* Delivery instructions */}
        <div style={{ background: "white", borderRadius: 18, border: "1px solid var(--border)", padding: 16, marginBottom: 16 }}>
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 10 }}>Delivery instructions</div>
          <label style={{ fontSize: 13, color: "var(--text-secondary)", fontWeight: 500, display: "block", marginBottom: 6 }}>Instructions (optional)</label>
          <textarea
            value={instructions}
            onChange={e => setInstructions(e.target.value)}
            placeholder="Leave at door. No contact."
            rows={3}
            style={{ width: "100%", padding: "12px 14px", border: "1.5px solid var(--border)", borderRadius: 12, resize: "none", fontSize: 14, fontFamily: "inherit", outline: "none", color: "var(--text-primary)" }}
          />
        </div>

        {/* Payment */}
        <div style={{ background: "white", borderRadius: 18, border: "1px solid var(--border)", padding: 16, marginBottom: 16 }}>
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 12 }}>Payment</div>
          {paymentMethods.map(m => (
            <div
              key={m.id}
              onClick={() => setPayment(m.id)}
              style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 14px", borderRadius: 14, border: "1.5px solid", borderColor: payment === m.id ? "var(--primary)" : "var(--border)", background: payment === m.id ? "var(--primary-light)" : "white", marginBottom: 8, cursor: "pointer" }}
            >
              <div style={{ width: 38, height: 38, borderRadius: 10, background: "var(--surface)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>
                {m.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{m.label}</div>
                <div style={{ color: "var(--text-secondary)", fontSize: 12 }}>{m.sub}</div>
              </div>
              <div style={{ width: 22, height: 22, borderRadius: "50%", border: "2px solid", borderColor: payment === m.id ? "var(--primary)" : "var(--border)", display: "flex", alignItems: "center", justifyContent: "center", background: payment === m.id ? "var(--primary)" : "white" }}>
                {payment === m.id && <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div style={{ background: "white", borderRadius: 18, border: "1px solid var(--border)", padding: 16, marginBottom: 16 }}>
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 12 }}>Summary</div>
          {[["Subtotal", `$${subtotal.toFixed(2)}`], ["Delivery fee", `$${deliveryFee.toFixed(2)}`], ["Service fee", `$${serviceFee.toFixed(2)}`]].map(([k, v]) => (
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
        <button className="btn-primary" onClick={handlePlaceOrder} disabled={placing}>
          {placing ? "Placing order…" : "Place order ✓"}
        </button>
      </div>
    </div>
  );
}
