"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface UserSession {
  name: string;
  email: string;
  role: "user" | "admin";
}

interface AuthContextType {
  user: UserSession | null;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserSession | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  // Load session from localStorage on client-side mount
  useEffect(() => {
    setIsMounted(true);
    const session = localStorage.getItem("aura_bridal_session");
    if (session) {
      try {
        setUser(JSON.parse(session));
      } catch (e) {
        console.error("Failed to parse auth session", e);
      }
    }
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    const formattedEmail = email.trim().toLowerCase();

    // Default Admin credentials check
    if (formattedEmail === "admin@aurabridal.com") {
      if (password === "admin123") {
        const adminSession: UserSession = {
          name: "Master Karigar (Admin)",
          email: formattedEmail,
          role: "admin",
        };
        setUser(adminSession);
        localStorage.setItem("aura_bridal_session", JSON.stringify(adminSession));
        return { success: true };
      } else {
        return { success: false, error: "Incorrect password for admin account." };
      }
    }

    // Default Patron credentials check
    if (formattedEmail === "patron@aurabridal.com" && password === "patron123") {
      const userSession: UserSession = {
        name: "Jappanjot Singh",
        email: formattedEmail,
        role: "user",
      };
      setUser(userSession);
      localStorage.setItem("aura_bridal_session", JSON.stringify(userSession));
      return { success: true };
    }

    // Check registered accounts in localStorage
    const registeredUsers = JSON.parse(localStorage.getItem("aura_bridal_registered") || "[]");
    const matchedUser = registeredUsers.find(
      (u: any) => u.email === formattedEmail && u.password === password
    );

    if (matchedUser) {
      const userSession: UserSession = {
        name: matchedUser.name,
        email: matchedUser.email,
        role: "user",
      };
      setUser(userSession);
      localStorage.setItem("aura_bridal_session", JSON.stringify(userSession));
      return { success: true };
    }

    return { success: false, error: "Invalid credentials. Try patron@aurabridal.com (password: patron123) or register a new account." };
  };

  const register = async (name: string, email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    const formattedEmail = email.trim().toLowerCase();

    if (formattedEmail === "admin@aurabridal.com") {
      return { success: false, error: "Cannot register using reserved admin coordinates." };
    }

    const registeredUsers = JSON.parse(localStorage.getItem("aura_bridal_registered") || "[]");
    const exists = registeredUsers.some((u: any) => u.email === formattedEmail);

    if (exists) {
      return { success: false, error: "An account is already configured for this email." };
    }

    // Save details to registry database
    const newUser = { name, email: formattedEmail, password };
    localStorage.setItem("aura_bridal_registered", JSON.stringify([...registeredUsers, newUser]));

    // Automatically log user in on registration
    const userSession: UserSession = {
      name,
      email: formattedEmail,
      role: "user",
    };
    setUser(userSession);
    localStorage.setItem("aura_bridal_session", JSON.stringify(userSession));

    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("aura_bridal_session");
  };

  const isAuthenticated = user !== null;
  const isAdmin = user?.role === "admin";

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        isAuthenticated,
        isAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
