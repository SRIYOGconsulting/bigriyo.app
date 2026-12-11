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

interface UpdateUserInput {
  name: string;
  email: string;
  phone: string;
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
  updateUser: (data: UpdateUserInput) => Promise<boolean>;
  changePassword: (password: string) => Promise<boolean>;
  login: (data: LoginInput) => Promise<boolean>;
  register: (data: RegisterInput) => Promise<boolean>;
  logout: () => Promise<boolean>;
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

    try {
      const normIdentity = data.identity.trim().toLowerCase();
      const matchedUser = usersList.find(
        (u) =>
          (data.type === "email" ? u.email === normIdentity : u.phone === normIdentity) &&
          u.role === data.role &&
          u.password === data.password
      );
      if (!matchedUser) return false;

      const updatedUser: User = {
        ...matchedUser,
        lastLoggedAt: new Date().toISOString()
      };

      const nextUsers = usersList.map((u) => (u === matchedUser ? updatedUser : u));

      persistUsers(nextUsers);
      persistCurrentUser(updatedUser);
      return true;
    } catch {
      return false;
    } finally {
      setLoading(false);
    }
  };

  const register = async (data: RegisterInput): Promise<boolean> => {
    setLoading(true);
    try {
      const emailExists = usersList.some((u) => u.email.toLowerCase() === data.email.trim().toLowerCase());
      const phoneExists = usersList.some((u) => u.phone === data.phone.trim());

      if (emailExists || phoneExists) return false;

      const now = new Date().toISOString();
      const newUser: User = {
        id: crypto.randomUUID(),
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
      return true;
    } catch {
      return false;
    } finally {
      setLoading(false);
    }
  };

  const updateUser = async (data: UpdateUserInput): Promise<boolean> => {
    if (!user) return false;
    setLoading(true);

    try {
      const nextName = data.name.trim();
      const nextPhone = data.phone.trim();
      const nextEmail = data.email.trim().toLowerCase();

      const nameChanged = nextName !== user.name;
      const emailChanged = nextEmail !== user.email;
      const phoneChanged = nextPhone !== user.phone;

      if (!nameChanged && !emailChanged && !phoneChanged) return false;

      const emailTaken = usersList.some((u) => u.id !== user.id && u.email === nextEmail);
      if (emailChanged && emailTaken) return false;

      const phoneTaken = usersList.some((u) => u.id !== user.id && u.phone === nextPhone);
      if (phoneChanged && phoneTaken) return false;

      const updatedUser: User = {
        ...user,
        name: nextName,
        email: nextEmail,
        phone: nextPhone
      };

      const nextUsers = usersList.map((u) => (u.id === user.id ? updatedUser : u));

      persistUsers(nextUsers);
      persistCurrentUser(updatedUser);
      return true;
    } catch {
      return false;
    } finally {
      setLoading(false);
    }
  };

  const changePassword = async (password: string) => {
    if (!user) return false;
    setLoading(true);

    try {
      if (password === user.password) return false;

      const updatedUser: User = {
        ...user,
        password
      };

      const nextUsers = usersList.map((u) => (u.id === user.id ? updatedUser : u));

      persistUsers(nextUsers);
      persistCurrentUser(updatedUser);
      return true;
    } catch {
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    if (!user) return false;
    setLoading(true);

    try {
      persistCurrentUser(null);
      return true;
    } catch {
      return false;
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, usersList, loading, updateUser, changePassword, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export default function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("Error: AuthContext was used outside AuthProvider!");
  return context;
}
