"use client";
import { useState, useEffect, useCallback } from "react";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  balance: number;
  referralCode: string;
  defaultAddress?: { street: string; apt?: string; city: string } | null;
};

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  const token = typeof window !== "undefined" ? localStorage.getItem("yum_token") : null;

  const fetchMe = useCallback(async (t?: string) => {
    const tok = t || (typeof window !== "undefined" ? localStorage.getItem("yum_token") : null);
    if (!tok) { setLoading(false); return; }
    try {
      const res = await fetch("/api/auth/me", { headers: { Authorization: `Bearer ${tok}` } });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
      } else {
        localStorage.removeItem("yum_token");
        setUser(null);
      }
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchMe(); }, [fetchMe]);

  const login = async (email: string, password: string): Promise<string | null> => {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) return data.error || "Login failed.";
    localStorage.setItem("yum_token", data.token);
    setUser(data.user);
    return null;
  };

  const register = async (
    name: string, email: string, password: string, referralCode?: string
  ): Promise<string | null> => {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, referralCode }),
    });
    const data = await res.json();
    if (!res.ok) return data.error || "Registration failed.";
    localStorage.setItem("yum_token", data.token);
    setUser(data.user);
    return null;
  };

  const logout = () => {
    localStorage.removeItem("yum_token");
    setUser(null);
  };

  const refreshUser = () => fetchMe();

  return { user, loading, token, login, register, logout, refreshUser, setUser };
}
