import { createContext, useContext, useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import api from "@/lib/api";

const AuthContext = createContext(null);

const isProtectedPath = (pathname) =>
  pathname === "/admin" ||
  pathname.startsWith("/admin/") ||
  pathname === "/teacher" ||
  pathname.startsWith("/teacher/");

export function AuthProvider({ children }) {
  const { pathname } = useLocation();
  const [user, setUser] = useState(null);
  const [checked, setChecked] = useState(false);

  const needsAuthCheck = isProtectedPath(pathname) && !checked;

  useEffect(() => {
    if (!needsAuthCheck) return;
    let active = true;
    api
      .get("/auth/me")
      .then((res) => {
        if (active) setUser(res.data.data);
      })
      .catch(() => {
        if (active) setUser(null);
      })
      .finally(() => {
        if (active) setChecked(true);
      });
    return () => {
      active = false;
    };
  }, [needsAuthCheck]);

  const login = async (email, password) => {
    const res = await api.post("/auth/login", { email, password });

    // Bug #7 fix — teacherId was missing from destructuring before
    const {
      id,
      name,
      email: userEmail,
      role,
      avatar,
      profileCompleted,
      teacherId,
    } = res.data.data;

    const userData = { id, name, email: userEmail, role, avatar, profileCompleted, teacherId };
    setUser(userData);
    setChecked(true);
    return userData;
  };

  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } catch {
      // continue even if server call fails
    } finally {
      setUser(null);
      setChecked(true);
    }
  };

  const updateUser = (patch) =>
    setUser((prev) => ({ ...prev, ...patch }));

  const loading = needsAuthCheck;

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be inside <AuthProvider>");
  return ctx;
};
