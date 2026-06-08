"use client";
import { useState, useEffect, useCallback } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────
type MenuItem = { id: string; name: string; description: string; price: number; image: string; popular: boolean };
type Restaurant = { id: string; name: string; cuisine: string[]; rating: number; reviews: number; deliveryTime: number; distance: string; priceLevel: string; cashback: boolean; address: string; hours: string; deliveryFee: number; image: string; active: boolean; menu: MenuItem[] };
type OrderItem = { id: string; name: string; price: number; qty: number };
type Order = { id: string; restaurantId: string; restaurantName: string; status: string; subtotal: number; deliveryFee: number; serviceFee: number; total: number; address: string; notes: string; payment: string; createdAt: string; items: OrderItem[]; user?: { name: string; email: string } | null };

const STATUSES = ["pending", "confirmed", "preparing", "ready", "delivered", "cancelled"];
const STATUS_COLOR: Record<string, string> = { pending: "#F59E0B", confirmed: "#6B6CF2", preparing: "#F97316", ready: "#0EA5E9", delivered: "#22C55E", cancelled: "#EF4444" };
const STATUS_BG: Record<string, string>   = { pending: "#FFF7E6", confirmed: "#EEF2FF", preparing: "#FFF0E6", ready: "#E8F5FF", delivered: "#E8FFE8", cancelled: "#FFF0F0" };
const BLANK_R = { name: "", cuisine: "", rating: "4.5", reviews: "0", deliveryTime: "30", distance: "", priceLevel: "$$", cashback: false, address: "", hours: "", deliveryFee: "2.00", image: "" };
const BLANK_M = { name: "", description: "", price: "", image: "", popular: false };

// ─── Input / Field helpers ────────────────────────────────────────────────────
const iStyle: React.CSSProperties = { width: "100%", padding: "10px 12px", border: "1.5px solid #E8E8EF", borderRadius: 10, fontSize: 14, outline: "none", boxSizing: "border-box", fontFamily: "inherit", background: "white" };
function I(props: React.InputHTMLAttributes<HTMLInputElement>) { return <input {...props} style={{ ...iStyle, ...props.style }} />; }
function F({ label, children, span }: { label: string; children: React.ReactNode; span?: boolean }) {
  return (
    <div style={span ? { gridColumn: "1/-1" } : {}}>
      <label style={{ fontSize: 11, fontWeight: 700, color: "#999", display: "block", marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</label>
      {children}
    </div>
  );
}
function Btn({ onClick, color, children, small }: { onClick: () => void; color: string; children: React.ReactNode; small?: boolean }) {
  return <button onClick={onClick} style={{ padding: small ? "5px 10px" : "7px 14px", background: color + "15", border: `1.5px solid ${color}44`, borderRadius: 8, color, fontWeight: 700, fontSize: small ? 11 : 12, cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap" }}>{children}</button>;
}

// ─── Restaurant form ──────────────────────────────────────────────────────────
type RFormData = typeof BLANK_R;
function RForm({ form, onChange }: { form: RFormData; onChange: (v: RFormData) => void }) {
  const f = (k: keyof RFormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    onChange({ ...form, [k]: k === "cashback" ? (e.target as HTMLInputElement).checked : e.target.value });
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
      <F label="Name *" span><I value={form.name} onChange={f("name")} placeholder="Restaurant name" /></F>
      <F label="Cuisine (comma-separated)" span><I value={form.cuisine} onChange={f("cuisine")} placeholder="Panamanian, Seafood" /></F>
      <F label="Image URL" span><I value={form.image} onChange={f("image")} placeholder="https://..." /></F>
      <F label="Address" span><I value={form.address} onChange={f("address")} placeholder="Avenida Balboa, Panamá" /></F>
      <F label="Hours"><I value={form.hours} onChange={f("hours")} placeholder="11am – 10pm" /></F>
      <F label="Distance"><I value={form.distance} onChange={f("distance")} placeholder="2.1 km" /></F>
      <F label="Rating"><I type="number" step="0.1" min="0" max="5" value={form.rating} onChange={f("rating")} /></F>
      <F label="Reviews"><I type="number" value={form.reviews} onChange={f("reviews")} /></F>
      <F label="Delivery time (min)"><I type="number" value={form.deliveryTime} onChange={f("deliveryTime")} /></F>
      <F label="Delivery fee ($)"><I type="number" step="0.01" value={form.deliveryFee} onChange={f("deliveryFee")} /></F>
      <F label="Price level">
        <select value={form.priceLevel} onChange={f("priceLevel")} style={iStyle}>
          <option>$</option><option>$$</option><option>$$$</option><option>$$$$</option>
        </select>
      </F>
      <F label="Cashback">
        <label style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 6, cursor: "pointer" }}>
          <input type="checkbox" checked={form.cashback} onChange={f("cashback")} style={{ width: 16, height: 16 }} />
          <span style={{ fontSize: 14 }}>20% cashback enabled</span>
        </label>
      </F>
    </div>
  );
}

// ─── Menu item form ───────────────────────────────────────────────────────────
type MFormData = typeof BLANK_M;
function MForm({ form, onChange }: { form: MFormData; onChange: (v: MFormData) => void }) {
  const f = (k: keyof MFormData) => (e: React.ChangeEvent<HTMLInputElement>) =>
    onChange({ ...form, [k]: k === "popular" ? e.target.checked : e.target.value });
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
      <F label="Item name *" span><I value={form.name} onChange={f("name")} placeholder="Ceviche Mixto" /></F>
      <F label="Description" span><I value={form.description} onChange={f("description")} placeholder="Short description" /></F>
      <F label="Image URL" span><I value={form.image} onChange={f("image")} placeholder="https://..." /></F>
      <F label="Price ($)"><I type="number" step="0.01" value={form.price} onChange={f("price")} placeholder="12.00" /></F>
      <F label="Popular">
        <label style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 6, cursor: "pointer" }}>
          <input type="checkbox" checked={form.popular} onChange={f("popular")} style={{ width: 16, height: 16 }} />
          <span style={{ fontSize: 14 }}>Mark as popular</span>
        </label>
      </F>
    </div>
  );
}

// ─── Login ────────────────────────────────────────────────────────────────────
function LoginScreen({ onLogin }: { onLogin: (key: string) => void }) {
  const [pw, setPw] = useState(""); const [err, setErr] = useState("");
  const tryLogin = async () => {
    const res = await fetch("/api/restaurants", { headers: { "x-admin-key": pw } });
    if (res.ok) onLogin(pw); else setErr("Wrong password");
  };
  return (
    <div style={{ position: "fixed", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "#F0F0F8", fontFamily: "system-ui", zIndex: 9999 }}>
      <div style={{ background: "white", borderRadius: 24, padding: "40px 44px", width: 380, boxShadow: "0 8px 40px rgba(0,0,0,0.12)" }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <svg width="52" height="52" viewBox="0 0 100 100"><rect width="100" height="100" rx="22" fill="#6B6CF2"/><text x="50" y="66" textAnchor="middle" fontFamily="Pacifico,cursive" fontSize="38" fill="white">yum</text></svg>
          <h1 style={{ margin: "14px 0 4px", fontSize: 22, fontWeight: 800 }}>Admin Panel</h1>
          <p style={{ color: "#888", fontSize: 14, margin: 0 }}>Sign in to manage your restaurants</p>
        </div>
        {err && <p style={{ color: "#EF4444", fontSize: 13, textAlign: "center", marginBottom: 12 }}>{err}</p>}
        <input type="password" placeholder="Admin password" value={pw} onChange={e => setPw(e.target.value)} onKeyDown={e => e.key === "Enter" && tryLogin()}
          style={{ ...iStyle, marginBottom: 14, fontSize: 15, padding: "13px 16px" }} autoFocus />
        <button onClick={tryLogin} style={{ width: "100%", padding: 15, background: "#6B6CF2", color: "white", border: "none", borderRadius: 14, fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>Sign in</button>
      </div>
    </div>
  );
}

// ─── Main app ─────────────────────────────────────────────────────────────────
export default function AdminPage() {
  const [adminKey, setAdminKey] = useState("");
  const [tab, setTab] = useState<"dashboard" | "restaurants" | "orders">("dashboard");
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  // Which restaurant we've "entered" (detail view)
  const [activeRestaurantId, setActiveRestaurantId] = useState<string | null>(null);

  const ah = useCallback(() => ({ "Content-Type": "application/json", "x-admin-key": adminKey }), [adminKey]);

  const loadRestaurants = useCallback(async () => {
    const d = await fetch("/api/restaurants").then(r => r.json());
    setRestaurants(d.restaurants ?? []);
  }, []);

  const loadOrders = useCallback(async (restaurantId?: string) => {
    setLoading(true);
    const url = "/api/orders" + (restaurantId ? `?restaurantId=${restaurantId}` : "");
    const d = await fetch(url, { headers: ah() }).then(r => r.json());
    setOrders(d.orders ?? []);
    setLoading(false);
  }, [ah]);

  useEffect(() => { if (adminKey) { loadRestaurants(); loadOrders(); } }, [adminKey, loadRestaurants, loadOrders]);

  if (!adminKey) return <LoginScreen onLogin={setAdminKey} />;

  const activeRestaurant = restaurants.find(r => r.id === activeRestaurantId) ?? null;

  return (
    <div style={{ position: "fixed", inset: 0, display: "flex", fontFamily: "system-ui", background: "#F5F5FB", zIndex: 9999 }}>
      {/* Sidebar */}
      <Sidebar tab={tab} setTab={t => { setTab(t); setActiveRestaurantId(null); }} />

      {/* Main */}
      <main style={{ flex: 1, overflow: "auto", height: "100%" }}>
        {tab === "dashboard" && <Dashboard restaurants={restaurants} orders={orders} />}
        {tab === "restaurants" && !activeRestaurant && (
          <RestaurantsGrid
            restaurants={restaurants}
            orders={orders}
            ah={ah}
            reload={() => { loadRestaurants(); loadOrders(); }}
            onEnter={id => setActiveRestaurantId(id)}
          />
        )}
        {tab === "restaurants" && activeRestaurant && (
          <RestaurantDetail
            restaurant={activeRestaurant}
            orders={orders.filter(o => o.restaurantId === activeRestaurant.id)}
            ah={ah}
            reload={async () => { await loadRestaurants(); await loadOrders(); }}
            onBack={() => setActiveRestaurantId(null)}
          />
        )}
        {tab === "orders" && (
          <OrdersTab orders={orders} restaurants={restaurants} loading={loading} ah={ah} reload={loadOrders} />
        )}
      </main>
    </div>
  );
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────
function Sidebar({ tab, setTab }: { tab: string; setTab: (t: "dashboard" | "restaurants" | "orders") => void }) {
  const items = [
    { id: "dashboard" as const, label: "Dashboard", icon: "📊" },
    { id: "restaurants" as const, label: "Restaurants", icon: "🍽️" },
    { id: "orders" as const, label: "Orders", icon: "📦" },
  ];
  return (
    <aside style={{ width: 220, background: "white", borderRight: "1px solid #E8E8EF", display: "flex", flexDirection: "column", flexShrink: 0, height: "100%" }}>
      <div style={{ padding: "22px 20px 18px", borderBottom: "1px solid #E8E8EF" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <svg width="34" height="34" viewBox="0 0 100 100"><rect width="100" height="100" rx="22" fill="#6B6CF2"/><text x="50" y="66" textAnchor="middle" fontFamily="Pacifico,cursive" fontSize="38" fill="white">yum</text></svg>
          <div><div style={{ fontWeight: 800, fontSize: 15 }}>Yum Admin</div><div style={{ fontSize: 11, color: "#aaa" }}>Management Panel</div></div>
        </div>
      </div>
      <nav style={{ padding: "12px 10px", flex: 1 }}>
        {items.map(item => (
          <button key={item.id} onClick={() => setTab(item.id)}
            style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", borderRadius: 12, border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: 14, fontWeight: tab === item.id ? 700 : 500, background: tab === item.id ? "#EEF2FF" : "transparent", color: tab === item.id ? "#6B6CF2" : "#555", marginBottom: 4, textAlign: "left" }}>
            <span style={{ fontSize: 17 }}>{item.icon}</span> {item.label}
          </button>
        ))}
      </nav>
      <div style={{ padding: "12px 20px 24px", borderTop: "1px solid #E8E8EF" }}>
        <a href="/" target="_blank" style={{ display: "block", textAlign: "center", padding: "8px", background: "#F5F5FB", borderRadius: 10, fontSize: 13, fontWeight: 600, color: "#555", textDecoration: "none" }}>View App ↗</a>
      </div>
    </aside>
  );
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
function Dashboard({ restaurants, orders }: { restaurants: Restaurant[]; orders: Order[] }) {
  const today = new Date().toDateString();
  const todayOrders = orders.filter(o => new Date(o.createdAt).toDateString() === today);
  const revenue = orders.reduce((s, o) => s + o.total, 0);
  const todayRevenue = todayOrders.reduce((s, o) => s + o.total, 0);
  const stats = [
    { label: "Active Restaurants", value: restaurants.filter(r => r.active).length, icon: "🍽️", color: "#6B6CF2" },
    { label: "Orders Today", value: todayOrders.length, icon: "📦", color: "#22C55E" },
    { label: "Revenue Today", value: `$${todayRevenue.toFixed(2)}`, icon: "💰", color: "#F59E0B" },
    { label: "Total Revenue", value: `$${revenue.toFixed(2)}`, icon: "📈", color: "#0EA5E9" },
    { label: "Pending", value: orders.filter(o => o.status === "pending").length, icon: "⏳", color: "#F97316" },
    { label: "Total Orders", value: orders.length, icon: "🧾", color: "#8B5CF6" },
  ];
  return (
    <div style={{ padding: 32 }}>
      <h1 style={{ fontSize: 24, fontWeight: 800, margin: "0 0 6px" }}>Dashboard</h1>
      <p style={{ color: "#888", margin: "0 0 28px" }}>Overview of your Yum platform</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))", gap: 16, marginBottom: 36 }}>
        {stats.map(s => (
          <div key={s.label} style={{ background: "white", borderRadius: 16, padding: "20px 22px", boxShadow: "0 1px 6px rgba(0,0,0,0.05)" }}>
            <div style={{ fontSize: 26, marginBottom: 10 }}>{s.icon}</div>
            <div style={{ fontSize: 26, fontWeight: 800, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 13, color: "#888", marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>
      <h2 style={{ fontSize: 18, fontWeight: 700, margin: "0 0 14px" }}>Recent Orders</h2>
      <div style={{ background: "white", borderRadius: 16, overflow: "hidden", boxShadow: "0 1px 6px rgba(0,0,0,0.05)" }}>
        {orders.length === 0 && <p style={{ color: "#aaa", padding: 24, textAlign: "center" }}>No orders yet.</p>}
        {orders.slice(0, 8).map((o, i) => (
          <div key={o.id} style={{ display: "flex", alignItems: "center", gap: 14, padding: "13px 20px", borderTop: i > 0 ? "1px solid #F0F0F8" : "none" }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{o.restaurantName}</div>
              <div style={{ fontSize: 12, color: "#888" }}>{o.user?.name ?? "Guest"} • {new Date(o.createdAt).toLocaleString()}</div>
            </div>
            <div style={{ fontWeight: 700, fontSize: 14 }}>${o.total.toFixed(2)}</div>
            <span style={{ background: STATUS_BG[o.status] ?? "#F0F0F8", color: STATUS_COLOR[o.status] ?? "#888", fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 8 }}>{o.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Restaurants Grid ─────────────────────────────────────────────────────────
function RestaurantsGrid({ restaurants, orders, ah, reload, onEnter }: { restaurants: Restaurant[]; orders: Order[]; ah: () => Record<string, string>; reload: () => void; onEnter: (id: string) => void }) {
  const [showAdd, setShowAdd] = useState(false);
  const [rForm, setRForm] = useState({ ...BLANK_R });

  const addRestaurant = async () => {
    if (!rForm.name) return;
    await fetch("/api/restaurants", { method: "POST", headers: ah(), body: JSON.stringify(rForm) });
    setShowAdd(false); setRForm({ ...BLANK_R }); reload();
  };

  return (
    <div style={{ padding: 32 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, margin: "0 0 4px" }}>Restaurants</h1>
          <p style={{ color: "#888", margin: 0 }}>{restaurants.length} total — click a card to manage it</p>
        </div>
        <button onClick={() => setShowAdd(true)} style={{ padding: "10px 22px", background: "#6B6CF2", color: "white", border: "none", borderRadius: 12, fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>+ Add Restaurant</button>
      </div>

      {showAdd && (
        <Modal title="Add Restaurant" onClose={() => setShowAdd(false)} onSave={addRestaurant} saveLabel="Add Restaurant">
          <RForm form={rForm} onChange={setRForm} />
        </Modal>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
        {restaurants.map(r => {
          const rOrders = orders.filter(o => o.restaurantId === r.id);
          return (
            <div key={r.id} onClick={() => onEnter(r.id)}
              style={{ background: "white", borderRadius: 18, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", cursor: "pointer", opacity: r.active ? 1 : 0.6, transition: "transform 0.15s, box-shadow 0.15s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 28px rgba(0,0,0,0.12)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = ""; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 2px 12px rgba(0,0,0,0.07)"; }}>
              <div style={{ position: "relative", height: 150 }}>
                {r.image ? <img src={r.image} alt={r.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <div style={{ width: "100%", height: "100%", background: "#EEEEF8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36 }}>🍽️</div>}
                <div style={{ position: "absolute", top: 10, right: 10 }}>
                  <span style={{ background: r.active ? "#E8FFE8" : "#FFE8E8", color: r.active ? "#22C55E" : "#EF4444", fontSize: 11, fontWeight: 700, padding: "3px 8px", borderRadius: 8 }}>{r.active ? "Active" : "Hidden"}</span>
                </div>
              </div>
              <div style={{ padding: "14px 16px 16px" }}>
                <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 3 }}>{r.name}</div>
                <div style={{ fontSize: 12, color: "#888", marginBottom: 8 }}>{r.cuisine.join(", ")} · ⭐ {r.rating} · {r.menu.length} items · {rOrders.length} orders</div>
                <div style={{ fontSize: 12, color: "#6B6CF2", fontWeight: 600 }}>Click to manage →</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Restaurant Detail ────────────────────────────────────────────────────────
function RestaurantDetail({ restaurant: r, orders, ah, reload, onBack }: { restaurant: Restaurant; orders: Order[]; ah: () => Record<string, string>; reload: () => Promise<void>; onBack: () => void }) {
  const [editForm, setEditForm] = useState<RFormData>({ name: r.name, cuisine: r.cuisine.join(", "), rating: String(r.rating), reviews: String(r.reviews), deliveryTime: String(r.deliveryTime), distance: r.distance, priceLevel: r.priceLevel, cashback: r.cashback, address: r.address, hours: r.hours, deliveryFee: String(r.deliveryFee), image: r.image });
  const [menuItems, setMenuItems] = useState<MenuItem[]>(r.menu);
  const [addForm, setAddForm] = useState<MFormData>({ ...BLANK_M });
  const [editItem, setEditItem] = useState<MenuItem | null>(null);
  const [editMForm, setEditMForm] = useState<MFormData>({ ...BLANK_M });
  const [saving, setSaving] = useState(false);
  const [savingInfo, setSavingInfo] = useState(false);
  const [activeSection, setActiveSection] = useState<"info" | "menu" | "orders">("menu");

  // Keep menu in sync when restaurant prop updates
  useEffect(() => { setMenuItems(r.menu); }, [r.menu]);

  const saveInfo = async () => {
    setSavingInfo(true);
    await fetch(`/api/restaurants/${r.id}`, { method: "PUT", headers: ah(), body: JSON.stringify(editForm) });
    await reload();
    setSavingInfo(false);
  };

  const toggleActive = async () => {
    await fetch(`/api/restaurants/${r.id}`, { method: "PUT", headers: ah(), body: JSON.stringify({ active: !r.active }) });
    await reload();
  };

  const deleteRestaurant = async () => {
    if (!confirm(`Delete "${r.name}" and all its menu items and orders?`)) return;
    await fetch(`/api/restaurants/${r.id}`, { method: "DELETE", headers: ah() });
    onBack();
    reload();
  };

  const addItem = async () => {
    if (!addForm.name || !addForm.price) return;
    setSaving(true);
    const res = await fetch(`/api/restaurants/${r.id}/menu`, { method: "POST", headers: ah(), body: JSON.stringify({ ...addForm, price: Number(addForm.price) }) });
    const d = await res.json();
    setMenuItems(prev => [...prev, d.item]);
    setAddForm({ ...BLANK_M });
    setSaving(false);
    reload();
  };

  const startEditItem = (item: MenuItem) => {
    setEditItem(item);
    setEditMForm({ name: item.name, description: item.description, price: String(item.price), image: item.image, popular: item.popular });
  };

  const saveEditItem = async () => {
    if (!editItem) return;
    setSaving(true);
    await fetch(`/api/restaurants/${r.id}/menu`, { method: "PUT", headers: ah(), body: JSON.stringify({ itemId: editItem.id, ...editMForm, price: Number(editMForm.price) }) });
    setMenuItems(prev => prev.map(i => i.id === editItem.id ? { ...i, ...editMForm, price: Number(editMForm.price) } : i));
    setEditItem(null);
    setSaving(false);
    reload();
  };

  const deleteItem = async (id: string) => {
    await fetch(`/api/restaurants/${r.id}/menu?itemId=${id}`, { method: "DELETE", headers: ah() });
    setMenuItems(prev => prev.filter(i => i.id !== id));
    reload();
  };

  const tabs = [
    { id: "menu" as const, label: `Menu (${menuItems.length})` },
    { id: "info" as const, label: "Restaurant Info" },
    { id: "orders" as const, label: `Orders (${orders.length})` },
  ];

  return (
    <div style={{ padding: 32 }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
        <button onClick={onBack} style={{ padding: "8px 14px", background: "white", border: "1.5px solid #E8E8EF", borderRadius: 10, cursor: "pointer", fontSize: 14, fontWeight: 600, fontFamily: "inherit", display: "flex", alignItems: "center", gap: 6 }}>
          ← Back
        </button>
        {r.image && <img src={r.image} alt="" style={{ width: 56, height: 56, borderRadius: 14, objectFit: "cover" }} />}
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: 22, fontWeight: 800, margin: "0 0 3px" }}>{r.name}</h1>
          <p style={{ color: "#888", margin: 0, fontSize: 13 }}>{r.cuisine.join(", ")} · ⭐ {r.rating} · {r.address}</p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Btn onClick={toggleActive} color={r.active ? "#F59E0B" : "#22C55E"}>{r.active ? "Hide" : "Show"}</Btn>
          <Btn onClick={deleteRestaurant} color="#EF4444">Delete</Btn>
        </div>
      </div>

      {/* Section tabs */}
      <div style={{ display: "flex", gap: 4, marginBottom: 24, background: "white", borderRadius: 12, padding: 4, width: "fit-content", boxShadow: "0 1px 6px rgba(0,0,0,0.05)" }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setActiveSection(t.id)}
            style={{ padding: "8px 18px", borderRadius: 9, border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: 14, fontWeight: activeSection === t.id ? 700 : 500, background: activeSection === t.id ? "#6B6CF2" : "transparent", color: activeSection === t.id ? "white" : "#666", transition: "all 0.15s" }}>
            {t.label}
          </button>
        ))}
      </div>

      {/* ── Menu section ── */}
      {activeSection === "menu" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 24, alignItems: "start" }}>
          {/* Left: item list */}
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
              <h2 style={{ fontSize: 17, fontWeight: 700, margin: 0 }}>Menu Items</h2>
              <span style={{ fontSize: 13, color: "#888" }}>{menuItems.length} items</span>
            </div>
            {menuItems.length === 0 && (
              <div style={{ background: "white", borderRadius: 14, padding: 32, textAlign: "center", color: "#aaa" }}>No menu items yet. Add your first item →</div>
            )}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {menuItems.map(item => (
                <div key={item.id} style={{ background: "white", borderRadius: 14, padding: "14px 16px", display: "flex", alignItems: "center", gap: 14, boxShadow: "0 1px 6px rgba(0,0,0,0.05)", border: editItem?.id === item.id ? "2px solid #6B6CF2" : "2px solid transparent" }}>
                  {item.image
                    ? <img src={item.image} alt={item.name} style={{ width: 56, height: 56, borderRadius: 10, objectFit: "cover", flexShrink: 0 }} />
                    : <div style={{ width: 56, height: 56, borderRadius: 10, background: "#F0F0F8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 }}>🍴</div>
                  }
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: 15, display: "flex", alignItems: "center", gap: 6 }}>
                      {item.name}
                      {item.popular && <span style={{ fontSize: 10, background: "#6B6CF2", color: "white", borderRadius: 6, padding: "2px 7px" }}>Popular</span>}
                    </div>
                    <div style={{ fontSize: 12, color: "#888", marginTop: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.description || "—"}</div>
                    <div style={{ fontWeight: 700, fontSize: 15, color: "#333", marginTop: 4 }}>${item.price.toFixed(2)}</div>
                  </div>
                  <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
                    <Btn onClick={() => startEditItem(item)} color="#6B6CF2" small>Edit</Btn>
                    <Btn onClick={() => deleteItem(item.id)} color="#EF4444" small>Delete</Btn>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: add / edit form */}
          <div style={{ background: "white", borderRadius: 16, padding: 22, boxShadow: "0 1px 8px rgba(0,0,0,0.06)", position: "sticky", top: 24 }}>
            {editItem ? (
              <>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                  <h3 style={{ margin: 0, fontSize: 15, fontWeight: 800 }}>Edit Item</h3>
                  <button onClick={() => setEditItem(null)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, color: "#999", lineHeight: 1 }}>×</button>
                </div>
                <MForm form={editMForm} onChange={setEditMForm} />
                <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                  <button onClick={() => setEditItem(null)} style={{ flex: 1, padding: 11, background: "#F0F0F8", border: "none", borderRadius: 10, cursor: "pointer", fontFamily: "inherit", fontWeight: 600, fontSize: 13 }}>Cancel</button>
                  <button onClick={saveEditItem} disabled={saving} style={{ flex: 2, padding: 11, background: "#6B6CF2", color: "white", border: "none", borderRadius: 10, cursor: "pointer", fontFamily: "inherit", fontWeight: 700, fontSize: 13 }}>{saving ? "Saving…" : "Save Changes"}</button>
                </div>
              </>
            ) : (
              <>
                <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 800 }}>Add New Item</h3>
                <MForm form={addForm} onChange={setAddForm} />
                <button onClick={addItem} disabled={saving || !addForm.name || !addForm.price}
                  style={{ marginTop: 14, width: "100%", padding: 12, background: saving ? "#ccc" : "#22C55E", color: "white", border: "none", borderRadius: 11, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", fontSize: 14 }}>
                  {saving ? "Adding…" : "+ Add to Menu"}
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* ── Info section ── */}
      {activeSection === "info" && (
        <div style={{ background: "white", borderRadius: 16, padding: 24, boxShadow: "0 1px 8px rgba(0,0,0,0.06)", maxWidth: 700 }}>
          <h2 style={{ fontSize: 17, fontWeight: 700, margin: "0 0 20px" }}>Edit Restaurant Info</h2>
          <RForm form={editForm} onChange={setEditForm} />
          <button onClick={saveInfo} disabled={savingInfo}
            style={{ marginTop: 20, padding: "12px 28px", background: savingInfo ? "#ccc" : "#6B6CF2", color: "white", border: "none", borderRadius: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", fontSize: 14 }}>
            {savingInfo ? "Saving…" : "Save Changes"}
          </button>
        </div>
      )}

      {/* ── Orders section ── */}
      {activeSection === "orders" && (
        <OrdersForRestaurant orders={orders} ah={ah} reload={() => reload()} />
      )}
    </div>
  );
}

// ─── Orders for a specific restaurant ────────────────────────────────────────
function OrdersForRestaurant({ orders, ah, reload }: { orders: Order[]; ah: () => Record<string, string>; reload: () => void }) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const updateStatus = async (id: string, status: string) => {
    await fetch(`/api/orders/${id}`, { method: "PUT", headers: ah(), body: JSON.stringify({ status }) });
    reload();
  };

  return (
    <div>
      <h2 style={{ fontSize: 17, fontWeight: 700, margin: "0 0 16px" }}>Orders ({orders.length})</h2>
      {orders.length === 0 && <div style={{ background: "white", borderRadius: 14, padding: 32, textAlign: "center", color: "#aaa" }}>No orders for this restaurant yet.</div>}
      <div style={{ background: "white", borderRadius: 16, overflow: "hidden", boxShadow: "0 1px 8px rgba(0,0,0,0.06)" }}>
        {orders.map((o, i) => (
          <div key={o.id}>
            <div onClick={() => setExpandedId(expandedId === o.id ? null : o.id)}
              style={{ display: "grid", gridTemplateColumns: "auto 1fr auto auto auto", gap: 16, alignItems: "center", padding: "14px 20px", borderTop: i > 0 ? "1px solid #F0F0F8" : "none", cursor: "pointer", background: expandedId === o.id ? "#FAFAFF" : "white" }}>
              <span style={{ fontWeight: 700, fontSize: 13, color: "#6B6CF2" }}>#{o.id.slice(-6).toUpperCase()}</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{o.user?.name ?? "Guest"}</div>
                <div style={{ fontSize: 12, color: "#888" }}>{new Date(o.createdAt).toLocaleString()}</div>
              </div>
              <span style={{ fontWeight: 700, fontSize: 14 }}>${o.total.toFixed(2)}</span>
              <div onClick={e => e.stopPropagation()}>
                <select value={o.status} onChange={e => updateStatus(o.id, e.target.value)}
                  style={{ padding: "6px 10px", border: `1.5px solid ${STATUS_COLOR[o.status] ?? "#ccc"}`, borderRadius: 8, fontSize: 12, fontWeight: 700, color: STATUS_COLOR[o.status], background: STATUS_BG[o.status], cursor: "pointer", fontFamily: "inherit", outline: "none" }}>
                  {STATUSES.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                </select>
              </div>
              <span style={{ color: "#aaa", fontSize: 16 }}>{expandedId === o.id ? "▲" : "▼"}</span>
            </div>
            {expandedId === o.id && (
              <div style={{ padding: "14px 20px 18px", background: "#F9F9FF", borderTop: "1px solid #EEEEFF", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "#888", textTransform: "uppercase", marginBottom: 8 }}>Items</div>
                  {o.items.map(item => (
                    <div key={item.id} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 5 }}>
                      <span>{item.name} <span style={{ color: "#aaa" }}>×{item.qty}</span></span>
                      <span style={{ fontWeight: 600 }}>${(item.price * item.qty).toFixed(2)}</span>
                    </div>
                  ))}
                  <div style={{ borderTop: "1px solid #E8E8EF", marginTop: 8, paddingTop: 8 }}>
                    {[["Subtotal", o.subtotal], ["Delivery", o.deliveryFee], ["Service fee", o.serviceFee]].map(([k, v]) => (
                      <div key={k as string} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#888", marginBottom: 2 }}>
                        <span>{k}</span><span>${(v as number).toFixed(2)}</span>
                      </div>
                    ))}
                    <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 14, marginTop: 4 }}>
                      <span>Total</span><span>${o.total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "#888", textTransform: "uppercase", marginBottom: 8 }}>Delivery Info</div>
                  <div style={{ fontSize: 13, marginBottom: 4 }}><b>Address:</b> {o.address || "—"}</div>
                  <div style={{ fontSize: 13, marginBottom: 4 }}><b>Notes:</b> {o.notes || "—"}</div>
                  <div style={{ fontSize: 13, marginBottom: 4 }}><b>Payment:</b> {o.payment}</div>
                  {o.user && <div style={{ fontSize: 13, marginBottom: 4 }}><b>Email:</b> {o.user.email}</div>}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Orders Tab (global) ──────────────────────────────────────────────────────
function OrdersTab({ orders, restaurants, loading, ah, reload }: { orders: Order[]; restaurants: Restaurant[]; loading: boolean; ah: () => Record<string, string>; reload: (restId?: string) => void }) {
  const [filterRest, setFilterRest] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = orders.filter(o => (!filterRest || o.restaurantId === filterRest) && (!filterStatus || o.status === filterStatus));

  const updateStatus = async (id: string, status: string) => {
    await fetch(`/api/orders/${id}`, { method: "PUT", headers: ah(), body: JSON.stringify({ status }) });
    reload(filterRest || undefined);
  };

  return (
    <div style={{ padding: 32 }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, margin: "0 0 4px" }}>Orders</h1>
          <p style={{ color: "#888", margin: 0 }}>{filtered.length} of {orders.length} orders</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <select value={filterRest} onChange={e => { setFilterRest(e.target.value); reload(e.target.value || undefined); }}
            style={{ padding: "9px 14px", border: "1.5px solid #E8E8EF", borderRadius: 10, fontSize: 13, fontFamily: "inherit", background: "white", outline: "none" }}>
            <option value="">All restaurants</option>
            {restaurants.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
            style={{ padding: "9px 14px", border: "1.5px solid #E8E8EF", borderRadius: 10, fontSize: 13, fontFamily: "inherit", background: "white", outline: "none" }}>
            <option value="">All statuses</option>
            {STATUSES.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
          </select>
        </div>
      </div>
      {loading && <p style={{ color: "#888", textAlign: "center" }}>Loading…</p>}
      <div style={{ background: "white", borderRadius: 16, overflow: "hidden", boxShadow: "0 1px 8px rgba(0,0,0,0.06)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "120px 1fr 130px 100px 180px 180px", padding: "11px 20px", background: "#F7F7FB", borderBottom: "1px solid #E8E8EF", fontSize: 11, fontWeight: 700, color: "#999", textTransform: "uppercase", letterSpacing: "0.05em" }}>
          <span>Order</span><span>Restaurant</span><span>Customer</span><span>Total</span><span>Status</span><span>Date</span>
        </div>
        {filtered.length === 0 && <p style={{ color: "#aaa", padding: 24, textAlign: "center" }}>No orders found.</p>}
        {filtered.map((o, i) => (
          <div key={o.id}>
            <div onClick={() => setExpandedId(expandedId === o.id ? null : o.id)}
              style={{ display: "grid", gridTemplateColumns: "120px 1fr 130px 100px 180px 180px", alignItems: "center", padding: "13px 20px", borderTop: i > 0 ? "1px solid #F0F0F8" : "none", cursor: "pointer", background: expandedId === o.id ? "#FAFAFF" : "white" }}>
              <span style={{ fontWeight: 700, fontSize: 13, color: "#6B6CF2" }}>#{o.id.slice(-6).toUpperCase()}</span>
              <span style={{ fontSize: 13, fontWeight: 500 }}>{o.restaurantName}</span>
              <span style={{ fontSize: 13, color: "#666" }}>{o.user?.name ?? "Guest"}</span>
              <span style={{ fontWeight: 700, fontSize: 13 }}>${o.total.toFixed(2)}</span>
              <div onClick={e => e.stopPropagation()}>
                <select value={o.status} onChange={e => updateStatus(o.id, e.target.value)}
                  style={{ padding: "5px 10px", border: `1.5px solid ${STATUS_COLOR[o.status] ?? "#ccc"}`, borderRadius: 8, fontSize: 12, fontWeight: 700, color: STATUS_COLOR[o.status], background: STATUS_BG[o.status], cursor: "pointer", fontFamily: "inherit", outline: "none" }}>
                  {STATUSES.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                </select>
              </div>
              <span style={{ fontSize: 12, color: "#888" }}>{new Date(o.createdAt).toLocaleString()}</span>
            </div>
            {expandedId === o.id && (
              <div style={{ padding: "14px 20px 18px", background: "#F9F9FF", borderTop: "1px solid #EEEEFF", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "#888", textTransform: "uppercase", marginBottom: 8 }}>Items</div>
                  {o.items.map(item => (
                    <div key={item.id} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 5 }}>
                      <span>{item.name} <span style={{ color: "#aaa" }}>×{item.qty}</span></span>
                      <span style={{ fontWeight: 600 }}>${(item.price * item.qty).toFixed(2)}</span>
                    </div>
                  ))}
                  <div style={{ borderTop: "1px solid #E8E8EF", marginTop: 8, paddingTop: 8 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 14 }}><span>Total</span><span>${o.total.toFixed(2)}</span></div>
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "#888", textTransform: "uppercase", marginBottom: 8 }}>Delivery</div>
                  <div style={{ fontSize: 13, marginBottom: 4 }}><b>Address:</b> {o.address || "—"}</div>
                  <div style={{ fontSize: 13, marginBottom: 4 }}><b>Notes:</b> {o.notes || "—"}</div>
                  <div style={{ fontSize: 13 }}><b>Payment:</b> {o.payment}</div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Modal ────────────────────────────────────────────────────────────────────
function Modal({ title, onClose, onSave, saveLabel, children }: { title: string; onClose: () => void; onSave: () => void; saveLabel: string; children: React.ReactNode }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ background: "white", borderRadius: 20, width: "100%", maxWidth: 600, maxHeight: "90vh", overflow: "auto", padding: 28, boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>{title}</h2>
          <button onClick={onClose} style={{ background: "#F0F0F8", border: "none", borderRadius: 10, width: 34, height: 34, cursor: "pointer", fontSize: 20, display: "flex", alignItems: "center", justifyContent: "center", color: "#666" }}>×</button>
        </div>
        {children}
        <div style={{ display: "flex", gap: 10, marginTop: 22 }}>
          <button onClick={onClose} style={{ flex: 1, padding: 13, background: "#F0F0F8", border: "none", borderRadius: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>Cancel</button>
          <button onClick={onSave} style={{ flex: 2, padding: 13, background: "#6B6CF2", color: "white", border: "none", borderRadius: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>{saveLabel}</button>
        </div>
      </div>
    </div>
  );
}
