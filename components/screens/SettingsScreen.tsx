"use client";
import { ChevronLeft, ChevronRight, Bell, Lock, Globe, Info, LogOut } from "lucide-react";
import { AuthUser } from "@/lib/useAuth";

type Props = { user: AuthUser | null; onBack: () => void; onLogout: () => void };

export default function SettingsScreen({ user, onBack, onLogout }: Props) {
  const sections = [
    {
      title: "Account",
      items: [
        { icon: <Lock size={18} />, label: "Change password", sub: "Update your password" },
        { icon: <Globe size={18} />, label: "Language", sub: "English" },
      ],
    },
    {
      title: "Notifications",
      items: [
        { icon: <Bell size={18} />, label: "Push notifications", sub: "Orders, offers, credits" },
      ],
    },
    {
      title: "About",
      items: [
        { icon: <Info size={18} />, label: "App version", sub: "1.0.0" },
      ],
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
            <h1 style={{ fontSize: 22, fontWeight: 800, margin: 0 }}>Settings</h1>
            <p style={{ fontSize: 13, color: "var(--text-secondary)", margin: 0 }}>{user?.email || ""}</p>
          </div>
        </div>

        <div style={{ padding: "0 20px 40px" }}>
          {/* Profile card */}
          <div style={{ display: "flex", alignItems: "center", gap: 14, background: "var(--surface)", borderRadius: 18, padding: "14px 16px", marginBottom: 24 }}>
            <div style={{ width: 52, height: 52, borderRadius: "50%", background: "var(--primary)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: 20, flexShrink: 0 }}>
              {user?.name?.trim().charAt(0).toUpperCase() ?? "?"}
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>{user?.name || "Guest"}</div>
              <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>{user?.email || ""}</div>
            </div>
          </div>

          {/* Setting sections */}
          {sections.map(section => (
            <div key={section.title} style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10, paddingLeft: 4 }}>
                {section.title}
              </div>
              <div style={{ background: "white", border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden" }}>
                {section.items.map((item, i) => (
                  <button
                    key={item.label}
                    style={{ width: "100%", display: "flex", alignItems: "center", gap: 14, padding: "13px 16px", background: "none", border: "none", borderTop: i > 0 ? "1px solid var(--border)" : "none", cursor: "pointer", textAlign: "left", fontFamily: "inherit" }}
                  >
                    <div style={{ width: 36, height: 36, borderRadius: 10, background: "var(--primary-light)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--primary)", flexShrink: 0 }}>
                      {item.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 14, color: "var(--text-primary)" }}>{item.label}</div>
                      <div style={{ fontSize: 12, color: "var(--text-secondary)", marginTop: 1 }}>{item.sub}</div>
                    </div>
                    <ChevronRight size={16} color="var(--text-muted)" />
                  </button>
                ))}
              </div>
            </div>
          ))}

          {/* Logout */}
          <button
            onClick={onLogout}
            style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, padding: "15px", background: "#FFF0F0", border: "1px solid #FFD0D0", borderRadius: 16, cursor: "pointer", color: "var(--danger)", fontWeight: 700, fontSize: 15, fontFamily: "inherit" }}
          >
            <LogOut size={18} /> Log out
          </button>
        </div>
      </div>
    </div>
  );
}
