"use client";
import { useState } from "react";
import { ArrowLeft, HelpCircle } from "lucide-react";

const steps = [
  { label: "Order placed", sub: "We received your order." },
  { label: "Confirmed", sub: "Restaurant confirmed your order.", detail: "Estimated: 25–40 min" },
  { label: "Preparing", sub: "Your food is being prepared." },
  { label: "On the way", sub: "Courier is heading to you." },
  { label: "Delivered", sub: "Enjoy your meal." },
];

type Props = { onBack: () => void; restaurantName: string };

export default function OrderTracking({ onBack, restaurantName }: Props) {
  const [currentStep, setCurrentStep] = useState(2);

  return (
    <div className="screen slide-in" style={{ display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 20px 16px", borderBottom: "1px solid var(--border)" }}>
        <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}>
          <ArrowLeft size={22} />
        </button>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontWeight: 700, fontSize: 17 }}>Order tracking</div>
          <div style={{ fontSize: 12, color: "var(--text-muted)" }}>#ord_...4777</div>
        </div>
        <button style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}>
          <HelpCircle size={20} color="var(--text-muted)" />
        </button>
      </div>

      <div className="screen-scroll" style={{ padding: "16px 20px" }}>
        {/* Order summary card */}
        <div style={{ background: "white", borderRadius: 18, border: "1px solid var(--border)", padding: 16, marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>{restaurantName}</div>
              <div style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 4 }}>3 items • $41.45 • Yum Credits</div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 8, fontSize: 13, color: "var(--text-secondary)" }}>
                <span>📍</span>
                <span style={{ fontWeight: 600, color: "var(--text-primary)" }}>123 Avenida Balboa, Apt 4B</span>
              </div>
            </div>
            <span style={{ background: "var(--primary-light)", color: "var(--primary)", fontSize: 12, fontWeight: 600, padding: "4px 12px", borderRadius: 12 }}>Delivery</span>
          </div>
        </div>

        {/* Live map (placeholder) */}
        <div style={{ background: "white", borderRadius: 18, border: "1px solid var(--border)", padding: 16, marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
            <span style={{ fontWeight: 700, fontSize: 15 }}>Live map</span>
            <span style={{ fontSize: 12, color: "var(--text-muted)" }}>(mocked)</span>
          </div>
          <div style={{ height: 140, background: "var(--surface)", borderRadius: 12, position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ position: "absolute", top: 24, left: 20, width: 36, height: 36, borderRadius: "50%", background: "var(--primary)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 18 }}>🍴</span>
            </div>
            <div style={{ position: "absolute", bottom: 20, right: 20, width: 36, height: 36, borderRadius: "50%", background: "var(--green)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 18 }}>🚴</span>
            </div>
            <div style={{ position: "absolute", top: "50%", left: "25%", right: "25%", height: 2, background: "#ccc", transform: "translateY(-50%)" }} />
            <span style={{ color: "var(--text-muted)", fontSize: 13 }}>Map view will be added later.</span>
          </div>
        </div>

        {/* Status */}
        <div style={{ background: "white", borderRadius: 18, border: "1px solid var(--border)", padding: 16, marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <span style={{ fontWeight: 700, fontSize: 15 }}>Status</span>
            <button
              onClick={() => setCurrentStep(s => Math.min(s + 1, steps.length - 1))}
              style={{ background: "none", border: "none", color: "var(--primary)", fontWeight: 600, fontSize: 13, cursor: "pointer" }}
            >
              Simulate update
            </button>
          </div>
          <div>
            {steps.map((step, i) => (
              <div key={i}>
                <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <div className={`status-dot${i <= currentStep ? " done" : ""}`}>
                    {i <= currentStep && (
                      <svg width="12" height="9" viewBox="0 0 12 9" fill="none">
                        <path d="M1 4L4.5 7.5L11 1" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </div>
                  <div style={{ flex: 1, paddingBottom: 8 }}>
                    <div style={{ fontWeight: i <= currentStep ? 700 : 500, fontSize: 14, color: i <= currentStep ? "var(--text-primary)" : "var(--text-muted)" }}>
                      {step.label}
                    </div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>{step.sub}</div>
                    {step.detail && i <= currentStep && (
                      <div style={{ fontSize: 12, color: "var(--text-secondary)", fontWeight: 600, marginTop: 2 }}>{step.detail}</div>
                    )}
                  </div>
                </div>
                {i < steps.length - 1 && <div className={`status-line${i < currentStep ? " done" : ""}`} style={{ marginBottom: 4 }} />}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom actions */}
      <div style={{ padding: "12px 20px 24px", borderTop: "1px solid var(--border)", display: "flex", gap: 12, flexShrink: 0 }}>
        <button className="btn-outline" style={{ flex: 1, padding: 14 }}>Receipt</button>
        <button className="btn-outline" style={{ flex: 1, padding: 14 }}>Reorder</button>
      </div>
    </div>
  );
}
