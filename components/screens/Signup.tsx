"use client";
import { useState } from "react";
import { ArrowLeft, Eye, EyeOff, AlertCircle, Gift } from "lucide-react";

type Props = {
  onBack: () => void;
  onSignup: () => void;
  registerFn: (name: string, email: string, password: string, referral?: string) => Promise<string | null>;
};

export default function Signup({ onBack, onSignup, registerFn }: Props) {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "", referral: "" });
  const [showPass, setShowPass] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSignup = async () => {
    if (!form.name.trim()) { setError("Please enter your full name."); return; }
    if (!form.email.trim()) { setError("Please enter your email."); return; }
    if (form.password.length < 6) { setError("Password must be at least 6 characters."); return; }
    if (form.password !== form.confirm) { setError("Passwords do not match."); return; }
    if (!agreed) { setError("Please agree to the Terms & Privacy."); return; }
    setLoading(true); setError("");
    const err = await registerFn(form.name, form.email, form.password, form.referral || undefined);
    setLoading(false);
    if (err) setError(err);
    else onSignup();
  };

  return (
    <div className="screen-scroll" style={{ padding: "0 24px 40px" }}>
      <div style={{ height: 20 }} />
      <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, color: "var(--text-primary)", fontWeight: 600, fontSize: 15, padding: "8px 0 20px", fontFamily: "inherit" }}>
        <ArrowLeft size={20} /> Back
      </button>

      <h1 style={{ fontSize: 28, fontWeight: 800, margin: "0 0 6px", letterSpacing: -0.4 }}>Create your account</h1>
      <p style={{ color: "var(--text-secondary)", fontSize: 15, margin: "0 0 24px" }}>
        Sign up to order delivery and pay by QR.
      </p>

      {error && (
        <div style={{ display: "flex", gap: 10, alignItems: "flex-start", background: "#FFF0F0", border: "1px solid #FFCDD2", borderRadius: 14, padding: "12px 14px", marginBottom: 16, color: "#C62828", fontSize: 14, lineHeight: 1.4 }}>
          <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
          {error}
        </div>
      )}

      <div style={{ background: "white", borderRadius: 22, border: "1px solid var(--border)", padding: 22, display: "flex", flexDirection: "column", gap: 16 }}>
        {(["Full name", "Email or phone", "Password", "Confirm password"] as const).map((label, i) => {
          const keys = ["name", "email", "password", "confirm"] as const;
          const key = keys[i];
          const isPass = i >= 2;
          return (
            <div key={label}>
              <label style={{ fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", display: "block", marginBottom: 8 }}>{label}</label>
              {isPass && i === 2 ? (
                <div style={{ position: "relative" }}>
                  <input
                    className="yum-input"
                    type={showPass ? "text" : "password"}
                    placeholder="••••••••"
                    value={form[key]}
                    onChange={set(key)}
                    style={{ paddingRight: 90 }}
                    autoComplete={i === 2 ? "new-password" : "new-password"}
                  />
                  <button
                    onClick={() => setShowPass(!showPass)}
                    style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "var(--surface)", border: "none", borderRadius: 22, cursor: "pointer", color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: 4, padding: "6px 11px", fontSize: 13, fontWeight: 600 }}
                  >
                    {showPass ? <EyeOff size={14} /> : <Eye size={14} />} Show
                  </button>
                </div>
              ) : (
                <input
                  className="yum-input"
                  type={isPass ? "password" : i === 1 ? "text" : "text"}
                  placeholder={i === 0 ? "Your name" : i === 1 ? "name@email.com or +507 6xxx-xxxx" : "••••••••"}
                  value={form[key]}
                  onChange={set(key)}
                  autoComplete={i === 0 ? "name" : i === 1 ? "email" : "new-password"}
                />
              )}
              {i === 2 && <p style={{ fontSize: 12, color: "var(--text-muted)", margin: "6px 0 0" }}>At least 6 characters</p>}
            </div>
          );
        })}

        {/* Referral code */}
        <div style={{ background: "var(--surface)", borderRadius: 14, padding: "14px" }}>
          <label style={{ fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
            <Gift size={14} color="var(--primary)" /> Referral code (optional)
          </label>
          <input
            className="yum-input"
            type="text"
            placeholder="YUM-XXXX"
            value={form.referral}
            onChange={set("referral")}
            style={{ textTransform: "uppercase", background: "white" }}
          />
          <p style={{ fontSize: 12, color: "var(--text-muted)", margin: "6px 0 0" }}>
            Enter a friend&apos;s code — you both get $10 in Yum Credits!
          </p>
        </div>

        <label style={{ display: "flex", alignItems: "flex-start", gap: 10, cursor: "pointer" }}>
          <div
            onClick={() => setAgreed(!agreed)}
            style={{ width: 22, height: 22, borderRadius: 6, border: "2px solid", borderColor: agreed ? "var(--primary)" : "var(--border)", background: agreed ? "var(--primary)" : "white", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}
          >
            {agreed && <svg width="12" height="9" viewBox="0 0 12 9" fill="none"><path d="M1 4L4.5 7.5L11 1" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
          </div>
          <span style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.5 }}>
            I agree to the <span style={{ color: "var(--primary)", fontWeight: 700 }}>Terms &amp; Privacy</span>
          </span>
        </label>

        <button className="btn-primary" onClick={handleSignup} disabled={!agreed || loading} style={{ marginTop: 4 }}>
          {loading ? "Creating account…" : "Create account"}
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
          <span style={{ color: "var(--text-muted)", fontSize: 13 }}>or</span>
          <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          <button className="btn-outline" style={{ flex: 1, padding: 14 }}>
            <svg width="18" height="18" viewBox="0 0 18 18"><path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/><path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" fill="#34A853"/><path d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/><path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/></svg>
            Google
          </button>
          <button className="btn-outline" style={{ flex: 1, padding: 14 }}>
            <svg width="16" height="18" viewBox="0 0 814 1000" fill="currentColor"><path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-37.5-167.7-117.8c-72.8-100.4-136.3-255.4-136.3-402.6C0 220.2 83.8 99.7 219.9 99.7c67.2 0 124.1 43.8 164.6 43.8 38.9 0 101.9-46.9 176.7-46.9 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z"/></svg>
            Apple
          </button>
        </div>
      </div>

      <p style={{ textAlign: "center", marginTop: 24, fontSize: 14, color: "var(--text-secondary)" }}>
        Already have an account?{" "}
        <button onClick={onBack} style={{ background: "none", border: "none", color: "var(--primary)", fontWeight: 700, cursor: "pointer", fontSize: 14, fontFamily: "inherit" }}>
          Log in
        </button>
      </p>
    </div>
  );
}
