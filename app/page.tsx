"use client";
import { useState, useEffect } from "react";
import { Home as HomeIcon, Search, ShoppingBag, Bike, User } from "lucide-react";
import { Restaurant, MenuItem } from "@/lib/data";
import { useAuth } from "@/lib/useAuth";

import Onboarding from "@/components/screens/Onboarding";
import Login from "@/components/screens/Login";
import Signup from "@/components/screens/Signup";
import Home from "@/components/screens/Home";
import Explore from "@/components/screens/Explore";
import RestaurantDetail from "@/components/screens/RestaurantDetail";
import Cart from "@/components/screens/Cart";
import Checkout from "@/components/screens/Checkout";
import OrderTracking from "@/components/screens/OrderTracking";
import Drawer from "@/components/screens/Drawer";
import Profile from "@/components/screens/Profile";
import Orders from "@/components/screens/Orders";
import Delivery from "@/components/screens/Delivery";
import Wallet from "@/components/screens/Wallet";
import Support from "@/components/screens/Support";
import SettingsScreen from "@/components/screens/SettingsScreen";
import AddressModal from "@/components/AddressModal";

type Screen =
  | "onboarding" | "login" | "signup"
  | "home" | "explore" | "orders" | "delivery" | "profile"
  | "restaurant" | "cart" | "checkout" | "tracking" | "wallet"
  | "support" | "settings";

type CartItem = { item: MenuItem; qty: number };

export default function App() {
  const auth = useAuth();
  const [screen, setScreen] = useState<Screen>("onboarding");
  const [tab, setTab] = useState<"home" | "explore" | "orders" | "delivery" | "profile">("home");
  const [prevScreen, setPrevScreen] = useState<Screen>("home");
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showDrawer, setShowDrawer] = useState(false);
  const [showAddressModal, setShowAddressModal] = useState(false);

  // Once auth loads, skip onboarding if already logged in
  useEffect(() => {
    if (!auth.loading && auth.user && screen === "onboarding") {
      setScreen("home");
      setTab("home");
    }
  }, [auth.loading, auth.user]);

  const go = (s: Screen) => { setPrevScreen(screen); setScreen(s); };

  const handleAddToCart = (item: MenuItem) => {
    setCart(prev => {
      const ex = prev.find(c => c.item.id === item.id);
      if (ex) return prev.map(c => c.item.id === item.id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { item, qty: 1 }];
    });
  };

  const handleQty = (id: string, delta: number) => {
    setCart(prev =>
      prev.map(c => c.item.id === id ? { ...c, qty: Math.max(0, c.qty + delta) } : c)
        .filter(c => c.qty > 0)
    );
  };

  const handleTabChange = (t: typeof tab) => { setTab(t); setScreen(t); };

  const afterLogin = () => { setScreen("home"); setTab("home"); };
  const handleLogout = () => { auth.logout(); setScreen("login"); setShowDrawer(false); };

  const mainTabs: Screen[] = ["home", "explore", "orders", "delivery", "profile"];
  const showBottomNav = mainTabs.includes(screen) && !showDrawer;

  const cartCount = cart.reduce((s, c) => s + c.qty, 0);

  if (auth.loading) {
    return (
      <div className="phone-shell" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
          <svg width="64" height="64" viewBox="0 0 100 100" fill="none">
            <rect width="100" height="100" rx="22" fill="#6B7AE8"/>
            <text x="50" y="66" textAnchor="middle" fontFamily="Pacifico, cursive" fontSize="38" fill="white">yum</text>
          </svg>
          <div style={{ color: "var(--text-muted)", fontSize: 14 }}>Loading…</div>
        </div>
      </div>
    );
  }

  return (
    <div className="phone-shell">
      {/* ── Screens ── */}
      {screen === "onboarding" && <Onboarding onDone={() => go("login")} />}

      {screen === "login" && (
        <div className="screen">
          <Login onLogin={afterLogin} onSignup={() => go("signup")} loginFn={auth.login} />
        </div>
      )}

      {screen === "signup" && (
        <div className="screen">
          <Signup onBack={() => go("login")} onSignup={afterLogin} registerFn={auth.register} />
        </div>
      )}

      {screen === "home" && (
        <div className="screen">
          <Home
            user={auth.user}
            onRestaurant={r => { setSelectedRestaurant(r); go("restaurant"); }}
            onDrawer={() => setShowDrawer(true)}
            onAddress={() => setShowAddressModal(true)}
          />
        </div>
      )}

      {screen === "explore" && (
        <div className="screen">
          <Explore onRestaurant={r => { setSelectedRestaurant(r); go("restaurant"); }} />
        </div>
      )}

      {screen === "orders" && <div className="screen"><Orders token={auth.token} /></div>}

      {screen === "delivery" && (
        <div className="screen">
          <Delivery balance={auth.user?.balance ?? 0} />
        </div>
      )}

      {screen === "profile" && (
        <div className="screen">
          <Profile user={auth.user} onWallet={() => go("wallet")} />
        </div>
      )}

      {screen === "restaurant" && selectedRestaurant && (
        <RestaurantDetail
          restaurant={selectedRestaurant}
          cart={cart}
          onAddToCart={handleAddToCart}
          onCart={() => go("cart")}
          onBack={() => setScreen(prevScreen)}
        />
      )}

      {screen === "cart" && (
        <Cart cart={cart} onQty={handleQty} onCheckout={() => go("checkout")} onBack={() => go("restaurant")} />
      )}

      {screen === "checkout" && (
        <Checkout
          cart={cart}
          user={auth.user}
          restaurantId={selectedRestaurant?.id ?? ""}
          restaurantName={selectedRestaurant?.name ?? ""}
          token={auth.token}
          onPlaceOrder={() => { setCart([]); go("tracking"); }}
          onBack={() => go("cart")}
        />
      )}

      {screen === "tracking" && (
        <OrderTracking
          restaurantName={selectedRestaurant?.name ?? "Restaurant"}
          onBack={() => { setScreen("home"); setTab("home"); }}
        />
      )}

      {screen === "wallet" && (
        <Wallet
          balance={auth.user?.balance ?? 0}
          token={auth.token}
          onBack={() => go(prevScreen)}
          onBalanceChange={b => auth.setUser(prev => prev ? { ...prev, balance: b } : prev)}
        />
      )}

      {screen === "support" && (
        <Support onBack={() => go(prevScreen)} />
      )}

      {screen === "settings" && (
        <SettingsScreen
          user={auth.user}
          onBack={() => go(prevScreen)}
          onLogout={handleLogout}
        />
      )}

      {/* ── Bottom nav ── */}
      {showBottomNav && (
        <nav className="bottom-nav">
          {[
            { id: "home", icon: <HomeIcon size={22} />, label: "Home" },
            { id: "explore", icon: <Search size={22} />, label: "Explore" },
            { id: "orders", icon: <ShoppingBag size={22} />, label: "Orders" },
            { id: "delivery", icon: <Bike size={22} />, label: "Delivery" },
            { id: "profile", icon: <User size={22} />, label: "Profile" },
          ].map(({ id, icon, label }) => (
            <button
              key={id}
              className={`nav-btn${tab === id ? " active" : ""}`}
              onClick={() => handleTabChange(id as typeof tab)}
            >
              <div style={{ position: "relative" }}>
                {icon}
                {id === "orders" && cartCount > 0 && (
                  <span style={{ position: "absolute", top: -4, right: -6, background: "var(--primary)", color: "white", borderRadius: "50%", width: 16, height: 16, fontSize: 10, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {cartCount}
                  </span>
                )}
              </div>
              {label}
            </button>
          ))}
        </nav>
      )}

      {/* ── Drawer ── */}
      {showDrawer && (
        <Drawer
          user={auth.user}
          onClose={() => setShowDrawer(false)}
          onWallet={() => { setShowDrawer(false); go("wallet"); }}
          onHistory={() => { setShowDrawer(false); setTab("orders"); setScreen("orders"); }}
          onReferral={() => { setShowDrawer(false); setTab("profile"); setScreen("profile"); }}
          onSupport={() => { setShowDrawer(false); go("support"); }}
          onSettings={() => { setShowDrawer(false); go("settings"); }}
          onLogout={handleLogout}
        />
      )}

      {/* ── Address modal ── */}
      {showAddressModal && (
        <AddressModal
          user={auth.user}
          token={auth.token}
          onSave={addr => {
            auth.setUser(prev => prev ? { ...prev, defaultAddress: addr } : prev);
            setShowAddressModal(false);
          }}
          onClose={() => setShowAddressModal(false)}
        />
      )}
    </div>
  );
}
