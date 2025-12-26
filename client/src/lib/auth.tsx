import { createContext, useContext, useState, ReactNode } from "react";
import { useLocation } from "wouter";

type User = {
  id: string;
  name: string;
  email: string;
  type: "buyer" | "seller";
};

type AuthContextType = {
  user: User | null;
  login: (email: string, type: "buyer" | "seller") => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [, setLocation] = useLocation();

  const login = (email: string, type: "buyer" | "seller") => {
    setUser({
      id: "1",
      name: email.split("@")[0],
      email,
      type,
    });
    setLocation("/");
  };

  const logout = () => {
    setUser(null);
    setLocation("/auth");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
