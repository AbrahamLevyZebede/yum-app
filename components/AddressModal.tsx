"use client";
import { useState } from "react";
import { X, MapPin } from "lucide-react";
import { AuthUser } from "@/lib/useAuth";

type Props = {
  user: AuthUser | null;
  token: string | null;
  onSave: (addr: { street: string; apt?: string; city: string }) => void;
  onClose: () => void;
};

export default function AddressModal({ user, token, onSave, onClose }: Props) {
  const current = user?.defaultAddress;
  const [street, setStreet] = useState(current?.street || "");
  const [apt, setApt] = useState(current?.apt || "");
  const [city, setCity] = useState(current?.city || "Panama City");
  const [label, setLabel] = useState("Home");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSave = async () => {
    if (!street.trim()) { setError("Please enter your street address."); return; }
    setLoading(true); setError("");
    try {
      const res = await fetch("/api/address", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ street: street.trim(), apt: apt.trim() || undefined, city: city.trim() || "Panama City", label, isDefault: true }),
      });
      if (!res.ok) { const d = await res.json(); setError(d.error || "Failed to save."); setLoading(false); return; }
      onSave({ street: street.trim(), apt: apt.trim() || undefined, city: city.trim() || "Panama City" });
    } catch {
      setError("Something went wrong.");
    }
    setLoading(false);
  };

  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 400, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)" }} />
      <div style={{ position: "relative", background: "white", borderRadius: "24px 24px 0 0", padding: "20px 20px 44px", zIndex: 1, animation: "slideUp 0.25s ease" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <MapPin size={20} color="var(--primary)" />
            <span style={{ fontWeight: 700, fontSize: 18 }}>Delivery address</span>
          </div>
          <button onClick={onClose} style={{ background: "var(--surface)", border: "none", borderRadius: 10, width: 34, height: 34, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <X size={16} />
          </button>
        </div>

        {error && (
          <div style={{ background: "#FFF0F0", border: "1px solid #FFCDD2", borderRadius: 12, padding: "10px 14px", marginBottom: 14, color: "#C62828", fontSize: 13 }}>
            {error}
          </div>
        )}

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", display: "block", marginBottom: 6 }}>Street address</label>
            <input className="yum-input" placeholder="e.g. Avenida Balboa 123" value={street} onChange={e => setStreet(e.target.value)} />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", display: "block", marginBottom: 6 }}>Apartment / Suite (optional)</label>
            <input className="yum-input" placeholder="Apt 4B, Suite 2, etc." value={apt} onChange={e => setApt(e.target.value)} />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", display: "block", marginBottom: 6 }}>City</label>
            <input className="yum-input" placeholder="Panama City" value={city} onChange={e => setCity(e.target.value)} />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", display: "block", marginBottom: 6 }}>Label</label>
            <div style={{ display: "flex", gap: 8 }}>
              {["Home", "Work", "Other"].map(l => (
                <button key={l} onClick={() => setLabel(l)} style={{ flex: 1, padding: "10px", border: "1.5px solid", borderColor: label === l ? "var(--primary)" : "var(--border)", borderRadius: 12, background: label === l ? "var(--primary-light)" : "white", color: label === l ? "var(--primary)" : "var(--text-secondary)", fontWeight: 600, fontSize: 14, cursor: "pointer", fontFamily: "inherit" }}>
                  {l}
                </button>
              ))}
            </div>
          </div>
          <button className="btn-primary" onClick={handleSave} disabled={loading} style={{ marginTop: 4 }}>
            {loading ? "Saving…" : "Save address"}
          </button>
        </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
