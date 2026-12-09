export type UserRole = "consumer" | "provider";
export type Identity = "email" | "phone";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  password: string;
  phone: string;
  lastLoggedAt: string;
  createdAt: string;
}
