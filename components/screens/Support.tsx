"use client";
import { ChevronLeft, MessageCircle, Mail, Phone, FileText, ChevronRight } from "lucide-react";

type Props = { onBack: () => void };

export default function Support({ onBack }: Props) {
  const items = [
    {
      icon: <MessageCircle size={20} />,
      label: "Chat with us",
      sub: "Typically replies in minutes",
      action: () => window.open("https://wa.me/50769000000", "_blank"),
    },
    {
      icon: <Mail size={20} />,
      label: "Email support",
      sub: "support@yumapp.pa",
      action: () => window.open("mailto:support@yumapp.pa"),
    },
    {
      icon: <Phone size={20} />,
      label: "Call us",
      sub: "+507 6900-0000",
      action: () => window.open("tel:+50769000000"),
    },
    {
      icon: <FileText size={20} />,
      label: "FAQ",
      sub: "Browse common questions",
      action: () => {},
    },
  ];

  return (
    <div className="screen">
      <div className="screen-scroll">
        {/* Header */}
        <div style={{ padding: "60px 20px 0", display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
          <button onClick={onBack} style={{ background: "var(--surface)", border: "none", borderRadius: 12, width: 40, height: 40, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <ChevronLeft size={20} />
          </button>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 800, margin: 0 }}>Support</h1>
            <p style={{ fontSize: 13, color: "var(--text-secondary)", margin: 0 }}>We're here to help</p>
          </div>
        </div>

        <div style={{ padding: "0 20px 40px" }}>
          {/* Hero */}
          <div style={{ background: "linear-gradient(135deg, var(--primary), #9B6DF2)", borderRadius: 20, padding: "24px 20px", marginBottom: 24, textAlign: "center" }}>
            <div style={{ fontSize: 36, marginBottom: 8 }}>🍽️</div>
            <div style={{ color: "white", fontWeight: 700, fontSize: 17, marginBottom: 4 }}>How can we help?</div>
            <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 13 }}>Available Mon–Sun, 8am–10pm</div>
          </div>

          {/* Contact options */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {items.map(item => (
              <button
                key={item.label}
                onClick={item.action}
                style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", background: "white", border: "1px solid var(--border)", borderRadius: 16, cursor: "pointer", textAlign: "left", fontFamily: "inherit" }}
              >
                <div style={{ width: 44, height: 44, borderRadius: 12, background: "var(--primary-light)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--primary)", flexShrink: 0 }}>
                  {item.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 15, color: "var(--text-primary)" }}>{item.label}</div>
                  <div style={{ fontSize: 12, color: "var(--text-secondary)", marginTop: 2 }}>{item.sub}</div>
                </div>
                <ChevronRight size={16} color="var(--text-muted)" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
