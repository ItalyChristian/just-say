"use client";

import { User } from "@/entities/user/user.types";
import dados from "@/mocks/dados.json";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

interface AuthContextType {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = "JustSay_mock_session";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem(STORAGE_KEY);
      if (stored) {
        const storedUser = JSON.parse(stored) as User;
        const currentUser = (dados.usuarios as User[]).find(
          (candidate) =>
            candidate.id === storedUser.id ||
            candidate.email === storedUser.email,
        );

        if (!currentUser) {
          sessionStorage.removeItem(STORAGE_KEY);
          return;
        }

        // Storage is only available after hydration; restore this tab's session here.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setUser(currentUser);
        if (currentUser.id !== storedUser.id) {
          sessionStorage.setItem(STORAGE_KEY, JSON.stringify(currentUser));
        }
      }
    } catch (e) {
      console.error("Erro ao ler sessão", e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = (newUser: User) => {
    setUser(newUser);
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem(STORAGE_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth deve ser usado dentro de um AuthProvider");
  }
  return context;
}
