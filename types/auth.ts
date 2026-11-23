export type UserRole = "consumer" | "provider";

export interface User {
  name: string;
  email: string;
  role: UserRole;
  password: string;
  lastLoggedAt: string;
  createdAt: string;
}
