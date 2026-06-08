"use client";
import { useState } from "react";
import { AuthUser } from "@/lib/useAuth";

type Props = { user: AuthUser | null; onWallet: () => void };

export default function Profile({ user, onWallet }: Props) {
  const [copied, setCopied] = useState(false);

  const copyCode = async () => {
    if (user?.referralCode) {
      await navigator.clipboard.writeText(user.referralCode).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const initials = user?.name
    ? user.name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2)
    : "YU";

  return (
    <div className="screen-scroll" style={{ padding: "0 20px 40px" }}>
      <div style={{ height: 54 }} />

      {/* User header */}
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
        <div style={{ width: 64, height: 64, borderRadius: "50%", background: "var(--primary)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: 22, flexShrink: 0 }}>
          {initials}
        </div>
        <div>
          <div style={{ fontWeight: 800, fontSize: 20, letterSpacing: -0.3 }}>{user?.name || "Guest"}</div>
          <div style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 2 }}>{user?.email}</div>
        </div>
      </div>

      {/* Credits card */}
      <div
        onClick={onWallet}
        style={{ background: "linear-gradient(135deg, #6B6CF2, #9B6DF2)", borderRadius: 22, padding: "22px", color: "white", marginBottom: 20, cursor: "pointer" }}
      >
        <div style={{ fontSize: 13, opacity: 0.8, marginBottom: 4 }}>Yum Credits balance</div>
        <div style={{ fontSize: 38, fontWeight: 800, marginBottom: 6, letterSpacing: -1 }}>${(user?.balance ?? 0).toFixed(2)}</div>
        <div style={{ fontSize: 13, opacity: 0.9 }}>20% cashback on every order at partner restaurants</div>
        <div style={{ marginTop: 16, display: "flex", gap: 10 }}>
          <button
            onClick={e => { e.stopPropagation(); onWallet(); }}
            style={{ flex: 1, padding: "11px", background: "rgba(255,255,255,0.2)", border: "none", borderRadius: 13, color: "white", fontWeight: 600, cursor: "pointer", fontSize: 14 }}
          >
            Add Credits
          </button>
          <button
            onClick={e => { e.stopPropagation(); onWallet(); }}
            style={{ flex: 1, padding: "11px", background: "rgba(255,255,255,0.2)", border: "none", borderRadius: 13, color: "white", fontWeight: 600, cursor: "pointer", fontSize: 14 }}
          >
            Transfer
          </button>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 24 }}>
        {[["12", "Orders"], ["$47.80", "Saved"], ["3", "Favorites"], ["20%", "Cashback rate"]].map(([v, k]) => (
          <div key={k} style={{ background: "var(--surface)", borderRadius: 16, padding: "16px", textAlign: "center" }}>
            <div style={{ fontSize: 22, fontWeight: 800, color: "var(--primary)" }}>{v}</div>
            <div style={{ fontSize: 12, color: "var(--text-secondary)", marginTop: 2 }}>{k}</div>
          </div>
        ))}
      </div>

      {/* Referral card */}
      <div style={{ background: "var(--surface)", borderRadius: 18, padding: 18, marginBottom: 20 }}>
        <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 6 }}>🎁 Refer a Friend</div>
        <p style={{ fontSize: 13, color: "var(--text-secondary)", margin: "0 0 14px", lineHeight: 1.55 }}>
          Share your code. You both get $10 in Yum Credits when your friend places their first order.
        </p>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <div style={{ flex: 1, background: "white", borderRadius: 12, border: "1.5px solid var(--border)", padding: "12px 14px", fontWeight: 800, fontSize: 15, letterSpacing: 2, color: "var(--primary)" }}>
            {user?.referralCode ?? "YUM-????"}
          </div>
          <button
            onClick={copyCode}
            style={{ padding: "12px 16px", background: copied ? "var(--green)" : "var(--primary)", color: "white", border: "none", borderRadius: 12, fontWeight: 600, cursor: "pointer", fontSize: 14, transition: "background 0.2s" }}
          >
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
      </div>

      {/* How Yum works */}
      <div style={{ background: "var(--surface)", borderRadius: 18, padding: 18 }}>
        <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 14 }}>How Yum Credits work</div>
        {[
          ["🛒", "Order at partner restaurants"],
          ["✨", "Pay with Yum Credits"],
          ["💰", "Earn 20% cashback automatically"],
          ["🔄", "Credits never expire — use anytime"],
        ].map(([icon, text]) => (
          <div key={text} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
            <span style={{ fontSize: 20 }}>{icon}</span>
            <span style={{ fontSize: 14, color: "var(--text-secondary)" }}>{text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
