"use client";

import { users as initialUsers } from "@/data";
import { Identity, User, UserRole } from "@/types";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const USERS_STORAGE_KEY = "bigriyo_user_list";
const CURRENT_USER_STORAGE_KEY = "bigriyo_curr_user";

interface LoginInput {
  role: string;
  identity: string;
  type: Identity;
  password: string;
}

interface RegisterInput {
  name: string;
  email: string;
  password: string;
  phone: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  usersList: User[];
  loading: boolean;
  login: (data: LoginInput) => Promise<boolean>;
  register: (data: RegisterInput) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

function readStoredUsers(): User[] {
  try {
    const raw = window.localStorage.getItem(USERS_STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(initialUsers));
      return initialUsers;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : initialUsers;
  } catch {
    return initialUsers;
  }
}

function readStoredCurrentUser(): User | null {
  try {
    const raw = window.localStorage.getItem(CURRENT_USER_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [usersList, setUsersList] = useState<User[]>(initialUsers);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    setUsersList(readStoredUsers());
    setUser(readStoredCurrentUser());
  }, []);

  const persistUsers = (nextUsers: User[]) => {
    setUsersList(nextUsers);
    try {
      window.localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(nextUsers));
    } catch (err) {
      console.error("Failed to save usersList to localStorage:", err);
    }
  };

  const persistCurrentUser = (nextUser: User | null) => {
    setUser(nextUser);
    try {
      if (nextUser) window.localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(nextUser));
      else window.localStorage.removeItem(CURRENT_USER_STORAGE_KEY);
    } catch (err) {
      console.error("Failed to sync current user in localStorage:", err);
    }
  };

  const login = async (data: LoginInput): Promise<boolean> => {
    setLoading(true);
    const normalizedIdentity = data.identity.trim().toLowerCase();

    const matchesIdentity = (u: User) =>
      data.type === "email" ? u.email === normalizedIdentity : u.phone === normalizedIdentity;

    const matchedUser = usersList.find(
      (u) => matchesIdentity(u) && u.role === data.role && u.password === data.password
    );

    if (!matchedUser) {
      setLoading(false);
      return false;
    }

    const updatedUser: User = {
      ...matchedUser,
      lastLoggedAt: new Date().toISOString()
    };

    const nextUsers = usersList.map((u) => (u === matchedUser ? updatedUser : u));

    persistUsers(nextUsers);
    persistCurrentUser(updatedUser);
    setLoading(false);
    return true;
  };

  const register = async (data: RegisterInput): Promise<boolean> => {
    setLoading(true);

    const emailExists = usersList.some((u) => u.email.toLowerCase() === data.email.trim().toLowerCase());
    const phoneExists = usersList.some((u) => u.phone === data.phone.trim());

    if (emailExists || phoneExists) {
      setLoading(false);
      return false;
    }

    const now = new Date().toISOString();
    const newUser: User = {
      name: data.name.trim(),
      email: data.email.trim(),
      password: data.password,
      role: data.role,
      phone: data.phone,
      createdAt: now,
      lastLoggedAt: now
    };

    const nextUsers = [...usersList, newUser];
    persistUsers(nextUsers);
    persistCurrentUser(newUser);
    setLoading(false);
    return true;
  };

  const logout = () => {
    persistCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, usersList, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export default function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("Error: AuthContext was used outside AuthProvider!");
  return context;
}
