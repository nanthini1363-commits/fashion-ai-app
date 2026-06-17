import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { authService } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem("fa_token"));
  const [loading, setLoading] = useState(true);

  const logout = useCallback(() => {
    localStorage.removeItem("fa_token");
    setToken(null);
    setUser(null);
  }, []);

  useEffect(() => {
    const init = async () => {
      if (!token) { setLoading(false); return; }
      try {
        const { user: me } = await authService.me();
        setUser(me);
      } catch {
        logout();
      } finally {
        setLoading(false);
      }
    };
    init();
  }, [token, logout]);

  const login = async (email, password) => {
    const { token: t, user: u } = await authService.login(email, password);
    localStorage.setItem("fa_token", t);
    setToken(t);
    setUser(u);
    return u;
  };

  const register = async (name, email, password) => {
    const { token: t, user: u } = await authService.register(name, email, password);
    localStorage.setItem("fa_token", t);
    setToken(t);
    setUser(u);
    return u;
  };

  const isAdmin = user?.role === "admin";

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
