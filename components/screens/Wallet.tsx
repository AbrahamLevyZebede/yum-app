"use client";
import { useState, useEffect } from "react";
import { ArrowLeft, Plus, Send, AlertCircle, CheckCircle, ArrowUpRight, ArrowDownLeft, Gift, ShoppingBag } from "lucide-react";

type Tx = {
  id: string;
  type: string;
  amount: number;
  description: string;
  createdAt: string;
  fromUser?: { name: string; email: string } | null;
  toUser?: { name: string; email: string } | null;
};

type Props = {
  balance: number;
  token: string | null;
  onBack: () => void;
  onBalanceChange: (b: number) => void;
};

export default function Wallet({ balance, token, onBack, onBalanceChange }: Props) {
  const [tab, setTab] = useState<"add" | "transfer" | "history">("history");
  const [txs, setTxs] = useState<Tx[]>([]);
  const [loading, setLoading] = useState(false);
  const [addAmount, setAddAmount] = useState("");
  const [transferEmail, setTransferEmail] = useState("");
  const [transferAmount, setTransferAmount] = useState("");
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const headers = { "Content-Type": "application/json", Authorization: `Bearer ${token}` };

  const loadHistory = async () => {
    if (!token) return;
    const res = await fetch("/api/wallet", { headers: { Authorization: `Bearer ${token}` } });
    if (res.ok) {
      const data = await res.json();
      setTxs(data.transactions);
      onBalanceChange(data.balance);
    }
  };

  useEffect(() => { loadHistory(); }, []);

  const handleAdd = async () => {
    const amt = parseFloat(addAmount);
    if (!amt || amt <= 0 || amt > 1000) { setMsg({ type: "err", text: "Enter an amount between $1 and $1,000." }); return; }
    setLoading(true); setMsg(null);
    const res = await fetch("/api/wallet", { method: "POST", headers, body: JSON.stringify({ action: "add", amount: amt }) });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) { setMsg({ type: "err", text: data.error }); return; }
    onBalanceChange(data.balance);
    setAddAmount("");
    setMsg({ type: "ok", text: `$${amt.toFixed(2)} added to your Yum Credits!` });
    loadHistory();
  };

  const handleTransfer = async () => {
    const amt = parseFloat(transferAmount);
    if (!transferEmail.trim()) { setMsg({ type: "err", text: "Enter the recipient's email." }); return; }
    if (!amt || amt <= 0) { setMsg({ type: "err", text: "Enter a valid amount." }); return; }
    if (amt > balance) { setMsg({ type: "err", text: "Insufficient balance." }); return; }
    setLoading(true); setMsg(null);
    const res = await fetch("/api/wallet", { method: "POST", headers, body: JSON.stringify({ action: "transfer", amount: amt, toEmail: transferEmail.trim() }) });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) { setMsg({ type: "err", text: data.error }); return; }
    onBalanceChange(data.balance);
    setTransferEmail(""); setTransferAmount("");
    setMsg({ type: "ok", text: `$${amt.toFixed(2)} sent to ${data.recipientName}!` });
    loadHistory();
  };

  const txIcon = (type: string) => {
    if (type === "ADD") return <Plus size={16} />;
    if (type === "TRANSFER_OUT") return <ArrowUpRight size={16} />;
    if (type === "TRANSFER_IN") return <ArrowDownLeft size={16} />;
    if (type === "REFERRAL_BONUS") return <Gift size={16} />;
    return <ShoppingBag size={16} />;
  };

  const txColor = (type: string) =>
    type === "TRANSFER_OUT" ? "var(--danger)" : "var(--green)";

  const txSign = (type: string) => type === "TRANSFER_OUT" ? "-" : "+";

  const presets = [10, 25, 50, 100];

  return (
    <div className="screen slide-in" style={{ display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", padding: "54px 20px 0" }}>
        <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", padding: "0 12px 0 0" }}>
          <ArrowLeft size={22} />
        </button>
        <span style={{ fontWeight: 700, fontSize: 18 }}>Yum Credits Wallet</span>
      </div>

      {/* Balance card */}
      <div style={{ margin: "20px 20px 0", background: "linear-gradient(135deg, #6B6CF2, #9B6DF2)", borderRadius: 22, padding: "24px" }}>
        <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 13, marginBottom: 4 }}>Available balance</div>
        <div style={{ color: "white", fontWeight: 800, fontSize: 40, letterSpacing: -1 }}>${balance.toFixed(2)}</div>
        <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 13, marginTop: 8 }}>Earn 20% cashback at partner restaurants</div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", margin: "20px 20px 0", background: "var(--surface)", borderRadius: 14, padding: 4, gap: 2 }}>
        {(["history", "add", "transfer"] as const).map(t => (
          <button
            key={t}
            onClick={() => { setTab(t); setMsg(null); }}
            style={{ flex: 1, padding: "10px", borderRadius: 11, border: "none", background: tab === t ? "white" : "transparent", color: tab === t ? "var(--primary)" : "var(--text-secondary)", fontWeight: tab === t ? 700 : 500, cursor: "pointer", fontSize: 14, fontFamily: "inherit", boxShadow: tab === t ? "0 1px 4px rgba(0,0,0,0.08)" : "none", transition: "all 0.15s" }}
          >
            {t === "history" ? "History" : t === "add" ? "Add Credits" : "Transfer"}
          </button>
        ))}
      </div>

      <div className="screen-scroll" style={{ padding: "16px 20px 24px" }}>
        {msg && (
          <div style={{ display: "flex", gap: 10, alignItems: "flex-start", background: msg.type === "ok" ? "#F0FFF4" : "#FFF0F0", border: `1px solid ${msg.type === "ok" ? "#C6F6D5" : "#FFCDD2"}`, borderRadius: 14, padding: "12px 14px", marginBottom: 16, color: msg.type === "ok" ? "#276749" : "#C62828", fontSize: 14, lineHeight: 1.4 }}>
            {msg.type === "ok" ? <CheckCircle size={16} style={{ flexShrink: 0 }} /> : <AlertCircle size={16} style={{ flexShrink: 0 }} />}
            {msg.text}
          </div>
        )}

        {/* Add credits */}
        {tab === "add" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ background: "white", borderRadius: 18, border: "1px solid var(--border)", padding: 18 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", display: "block", marginBottom: 10 }}>Amount (USD)</label>
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", fontWeight: 700, fontSize: 18, color: "var(--text-primary)" }}>$</span>
                <input
                  className="yum-input"
                  type="number"
                  min="1" max="1000"
                  placeholder="0.00"
                  value={addAmount}
                  onChange={e => setAddAmount(e.target.value)}
                  style={{ paddingLeft: 32, fontSize: 18, fontWeight: 700 }}
                />
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                {presets.map(p => (
                  <button
                    key={p}
                    onClick={() => setAddAmount(String(p))}
                    style={{ flex: 1, padding: "8px 0", background: addAmount === String(p) ? "var(--primary)" : "var(--surface)", color: addAmount === String(p) ? "white" : "var(--text-primary)", border: "none", borderRadius: 10, fontWeight: 600, fontSize: 14, cursor: "pointer", fontFamily: "inherit" }}
                  >
                    ${p}
                  </button>
                ))}
              </div>
            </div>
            <button className="btn-primary" onClick={handleAdd} disabled={loading || !addAmount}>
              <Plus size={18} /> {loading ? "Processing…" : `Add $${parseFloat(addAmount || "0").toFixed(2)} Credits`}
            </button>
            <p style={{ textAlign: "center", fontSize: 12, color: "var(--text-muted)", margin: 0 }}>
              Demo mode — no real payment is processed.
            </p>
          </div>
        )}

        {/* Transfer */}
        {tab === "transfer" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ background: "white", borderRadius: 18, border: "1px solid var(--border)", padding: 18 }}>
              <div style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", display: "block", marginBottom: 8 }}>Recipient email</label>
                <input
                  className="yum-input"
                  type="email"
                  placeholder="friend@email.com"
                  value={transferEmail}
                  onChange={e => setTransferEmail(e.target.value)}
                />
              </div>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", display: "block", marginBottom: 8 }}>Amount (USD)</label>
                <div style={{ position: "relative" }}>
                  <span style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", fontWeight: 700, fontSize: 18, color: "var(--text-primary)" }}>$</span>
                  <input
                    className="yum-input"
                    type="number"
                    min="1"
                    placeholder="0.00"
                    value={transferAmount}
                    onChange={e => setTransferAmount(e.target.value)}
                    style={{ paddingLeft: 32, fontSize: 18, fontWeight: 700 }}
                  />
                </div>
                <p style={{ fontSize: 12, color: "var(--text-muted)", margin: "6px 0 0" }}>
                  Balance: ${balance.toFixed(2)}
                </p>
              </div>
            </div>
            <button className="btn-primary" onClick={handleTransfer} disabled={loading || !transferEmail || !transferAmount}>
              <Send size={18} /> {loading ? "Sending…" : "Send Credits"}
            </button>
          </div>
        )}

        {/* History */}
        {tab === "history" && (
          <div>
            {txs.length === 0 ? (
              <div style={{ textAlign: "center", padding: "40px 0", color: "var(--text-muted)" }}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>💳</div>
                <div style={{ fontWeight: 600, marginBottom: 6 }}>No transactions yet</div>
                <div style={{ fontSize: 13 }}>Add credits to get started.</div>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {txs.map(tx => (
                  <div key={tx.id} style={{ background: "white", borderRadius: 16, border: "1px solid var(--border)", padding: "14px 16px", display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 12, background: tx.type === "TRANSFER_OUT" ? "#FFF0F0" : "#F0FFF4", display: "flex", alignItems: "center", justifyContent: "center", color: txColor(tx.type), flexShrink: 0 }}>
                      {txIcon(tx.type)}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{tx.description}</div>
                      <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>
                        {new Date(tx.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                      </div>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: 15, color: txColor(tx.type) }}>
                      {txSign(tx.type)}${tx.amount.toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
