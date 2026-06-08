"use client";
import { useState } from "react";
import { Eye, EyeOff, AlertCircle } from "lucide-react";

type Props = {
  onLogin: () => void;
  onSignup: () => void;
  loginFn: (email: string, password: string) => Promise<string | null>;
};

export default function Login({ onLogin, onSignup, loginFn }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) { setError("Please enter your email and password."); return; }
    setLoading(true); setError("");
    const err = await loginFn(email, password);
    setLoading(false);
    if (err) setError(err);
    else onLogin();
  };

  const handleGoogle = () => setError("Google login coming soon. Use email & password.");
  const handleApple = () => setError("Apple login coming soon. Use email & password.");

  return (
    <div className="screen-scroll" style={{ padding: "0 24px 40px" }}>
      <div style={{ height: 64 }} />

      {/* Logo */}
      <div style={{ marginBottom: 28 }}>
        <svg width="56" height="56" viewBox="0 0 100 100" fill="none" style={{ borderRadius: 18 }}>
          <rect width="100" height="100" rx="22" fill="#6B7AE8"/>
          <text x="50" y="66" textAnchor="middle" fontFamily="Pacifico, cursive" fontSize="38" fill="white">yum</text>
        </svg>
      </div>

      <h1 style={{ fontSize: 30, fontWeight: 800, margin: "0 0 6px", letterSpacing: -0.5 }}>Welcome back</h1>
      <p style={{ color: "var(--text-secondary)", fontSize: 15, margin: "0 0 28px" }}>
        Log in to order delivery or pay by QR.
      </p>

      {/* Error banner */}
      {error && (
        <div style={{ display: "flex", gap: 10, alignItems: "flex-start", background: "#FFF0F0", border: "1px solid #FFCDD2", borderRadius: 14, padding: "12px 14px", marginBottom: 16, color: "#C62828", fontSize: 14, lineHeight: 1.4 }}>
          <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
          {error}
        </div>
      )}

      <div style={{ background: "white", borderRadius: 22, border: "1px solid var(--border)", padding: 22, display: "flex", flexDirection: "column", gap: 16 }}>
        <div>
          <label style={{ fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", display: "block", marginBottom: 8 }}>Email or phone</label>
          <input
            className="yum-input"
            type="text"
            placeholder="name@email.com or +507 6xxx-xxxx"
            value={email}
            onChange={e => { setEmail(e.target.value); setError(""); }}
            onKeyDown={e => e.key === "Enter" && handleLogin()}
            autoComplete="email"
          />
        </div>

        <div>
          <label style={{ fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", display: "block", marginBottom: 8 }}>Password</label>
          <div style={{ position: "relative" }}>
            <input
              className="yum-input"
              type={showPass ? "text" : "password"}
              placeholder="••••••••"
              value={password}
              onChange={e => { setPassword(e.target.value); setError(""); }}
              onKeyDown={e => e.key === "Enter" && handleLogin()}
              style={{ paddingRight: 90 }}
              autoComplete="current-password"
            />
            <button
              onClick={() => setShowPass(!showPass)}
              style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "var(--surface)", border: "none", borderRadius: 22, cursor: "pointer", color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: 4, padding: "6px 11px", fontSize: 13, fontWeight: 600 }}
            >
              {showPass ? <EyeOff size={14} /> : <Eye size={14} />} Show
            </button>
          </div>
          <button style={{ background: "none", border: "none", color: "var(--primary)", fontSize: 13, fontWeight: 600, cursor: "pointer", padding: "8px 0 0", fontFamily: "inherit" }}>
            Forgot password?
          </button>
        </div>

        <button className="btn-primary" onClick={handleLogin} disabled={loading} style={{ marginTop: 4 }}>
          {loading ? "Logging in…" : "Log in"}
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
          <span style={{ color: "var(--text-muted)", fontSize: 13 }}>or</span>
          <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          <button className="btn-outline" style={{ flex: 1, padding: 14 }} onClick={handleGoogle}>
            <svg width="18" height="18" viewBox="0 0 18 18"><path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/><path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" fill="#34A853"/><path d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/><path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/></svg>
            Google
          </button>
          <button className="btn-outline" style={{ flex: 1, padding: 14 }} onClick={handleApple}>
            <svg width="16" height="18" viewBox="0 0 814 1000" fill="currentColor"><path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-37.5-167.7-117.8c-72.8-100.4-136.3-255.4-136.3-402.6C0 220.2 83.8 99.7 219.9 99.7c67.2 0 124.1 43.8 164.6 43.8 38.9 0 101.9-46.9 176.7-46.9 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z"/></svg>
            Apple
          </button>
        </div>
      </div>

      <p style={{ textAlign: "center", marginTop: 24, fontSize: 14, color: "var(--text-secondary)" }}>
        New to Yum?{" "}
        <button onClick={onSignup} style={{ background: "none", border: "none", color: "var(--primary)", fontWeight: 700, cursor: "pointer", fontSize: 14, fontFamily: "inherit" }}>
          Create an account
        </button>
      </p>
    </div>
  );
}
