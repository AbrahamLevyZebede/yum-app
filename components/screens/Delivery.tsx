"use client";

export default function Delivery({ balance }: { balance: number }) {
  return (
    <div className="screen-scroll" style={{ padding: "0 20px 40px" }}>
      <div style={{ height: 54 }} />
      <h1 style={{ fontSize: 24, fontWeight: 800, margin: "0 0 4px" }}>Deliveries</h1>
      <p style={{ color: "var(--text-secondary)", fontSize: 14, margin: "0 0 20px" }}>Track your active orders.</p>

      <div style={{ background: "var(--surface)", borderRadius: 20, padding: "40px 20px", textAlign: "center" }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🚴</div>
        <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 8 }}>No active deliveries</div>
        <p style={{ color: "var(--text-secondary)", fontSize: 14, margin: 0, lineHeight: 1.6 }}>
          Your active orders will appear here. Order from a restaurant to get started!
        </p>
      </div>

      <div style={{ marginTop: 24, background: "linear-gradient(135deg, #6B6CF2, #9B6DF2)", borderRadius: 18, padding: "20px", color: "white" }}>
        <div style={{ fontSize: 12, opacity: 0.8, marginBottom: 4 }}>Yum Credits</div>
        <div style={{ fontWeight: 800, fontSize: 22, marginBottom: 4 }}>${balance.toFixed(2)} available</div>
        <div style={{ fontSize: 13, opacity: 0.9 }}>Earn 20% cashback on your next order at any partner restaurant.</div>
      </div>
    </div>
  );
}
