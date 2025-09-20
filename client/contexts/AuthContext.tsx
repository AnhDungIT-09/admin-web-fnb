import React, { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

type Role = "super_admin" | "manager" | "staff";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  branch?: string;
  permissions: string[];
}

interface AuthContextValue {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  updatePermissions: (permissions: string[]) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  const login = (u: User) => {
    setUser(u);
    navigate("/");
  };

  const logout = () => {
    setUser(null);
    navigate("/login");
  };

  const updatePermissions = (permissions: string[]) => {
    if (!user) return;
    setUser({ ...user, permissions });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updatePermissions }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
