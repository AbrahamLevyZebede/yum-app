"use client";
import { Settings, Wallet, History, Users, Headphones, LogOut, ChevronRight, X } from "lucide-react";
import { AuthUser } from "@/lib/useAuth";

type Props = {
  user: AuthUser | null;
  onClose: () => void;
  onWallet: () => void;
  onHistory: () => void;
  onReferral: () => void;
  onSupport: () => void;
  onSettings: () => void;
  onLogout: () => void;
};

export default function Drawer({ user, onClose, onWallet, onHistory, onReferral, onSupport, onSettings, onLogout }: Props) {
  const initials = user?.name
    ? user.name.trim().charAt(0).toUpperCase()
    : "?";

  const items = [
    { icon: <Wallet size={20} />, label: "Wallet", action: onWallet },
    { icon: <History size={20} />, label: "History", action: onHistory },
    { icon: <Users size={20} />, label: "Refer a Friend", action: onReferral },
    { icon: <Headphones size={20} />, label: "Support", action: onSupport },
    { icon: <Settings size={20} />, label: "Settings", action: onSettings },
  ];

  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 300, display: "flex" }}>
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.48)" }} />
      <div className="drawer-panel" style={{ position: "relative", width: 300, background: "white", height: "100%", display: "flex", flexDirection: "column", zIndex: 1 }}>
        <div style={{ height: 54 }} />
        <div style={{ padding: "16px 20px 0", flex: 1 }}>
          <button onClick={onClose} style={{ position: "absolute", top: 20, right: 16, background: "var(--surface)", border: "none", borderRadius: 11, width: 36, height: 36, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <X size={18} />
          </button>

          {/* User profile */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "var(--surface)", borderRadius: 18, padding: "14px 16px", marginBottom: 24, cursor: "pointer" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 46, height: 46, borderRadius: "50%", background: "var(--primary)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: 16 }}>
                {initials}
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{user?.name || "Guest"}</div>
                <div style={{ fontSize: 12, color: "var(--text-secondary)", marginTop: 1 }}>{user?.email || ""}</div>
              </div>
            </div>
            <ChevronRight size={18} color="var(--text-muted)" />
          </div>

          {/* Credits badge */}
          <div style={{ background: "linear-gradient(135deg, var(--primary), #9B6DF2)", borderRadius: 14, padding: "12px 16px", marginBottom: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 12 }}>Yum Credits</div>
              <div style={{ color: "white", fontWeight: 800, fontSize: 20, marginTop: 2 }}>
                ${(user?.balance ?? 0).toFixed(2)}
              </div>
            </div>
            <button onClick={onWallet} style={{ background: "rgba(255,255,255,0.2)", border: "none", borderRadius: 10, color: "white", padding: "6px 14px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
              Manage
            </button>
          </div>

          <div style={{ height: 1, background: "var(--border)", marginBottom: 12 }} />

          {items.map(item => (
            <button
              key={item.label}
              onClick={() => { item.action(); onClose(); }}
              style={{ width: "100%", display: "flex", alignItems: "center", gap: 14, padding: "13px 8px", background: "none", border: "none", cursor: "pointer", borderRadius: 14, fontFamily: "inherit", fontSize: 15, fontWeight: 500, color: "var(--text-primary)" }}
            >
              <div style={{ width: 40, height: 40, borderRadius: 12, background: "var(--surface)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--primary)" }}>
                {item.icon}
              </div>
              {item.label}
              <ChevronRight size={16} color="var(--text-muted)" style={{ marginLeft: "auto" }} />
            </button>
          ))}
        </div>

        <div style={{ padding: "0 20px 48px" }}>
          <div style={{ height: 1, background: "var(--border)", marginBottom: 12 }} />
          <button
            onClick={onLogout}
            style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "12px 8px", background: "none", border: "none", cursor: "pointer", color: "var(--danger)", fontWeight: 600, fontSize: 15, fontFamily: "inherit" }}
          >
            <LogOut size={20} /> Log out
          </button>
          <div style={{ textAlign: "center", marginTop: 12, fontSize: 12, color: "var(--text-muted)" }}>v1.0.0</div>
        </div>
      </div>
    </div>
  );
}
