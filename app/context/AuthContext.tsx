"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

interface User {
  name: string;
  email: string;
  password: string;
}

interface AuthContextType {
  user: User | null;
  signup: (userData: User) => void;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);


  useEffect(() => {
    const storedUser = localStorage.getItem("loggedInUser");
    console.log("AuthProvider useEffect running, storedUser:", storedUser); 

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    console.log("AuthProvider mounted, user:", user);
  }, []);

  const signup = (userData: User) => {
    localStorage.setItem("registeredUser", JSON.stringify(userData));
  };

  const login = (email: string, password: string) => {
    const storedUser = localStorage.getItem("registeredUser");

    if (!storedUser) return false;

    const parsedUser = JSON.parse(storedUser);

    if (
      parsedUser.email === email &&
      parsedUser.password === password
    ) {
      setUser(parsedUser);
      localStorage.setItem(
        "loggedInUser",
        JSON.stringify(parsedUser)
      );

      return true;
    }

    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("loggedInUser");
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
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