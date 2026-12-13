import { ReactNode } from "react";

export type UserRole =
  | "Student"
  | "Teacher"
  | "Mentor"
  | "Institution Admin"
  | "Platform Admin"|"Institution"
  |"Self-Learning"|
  "Moderator"

export type UserStatus =
  | "Active"
  | "Pending"
  | "Suspended";

export interface User {
  id: string| number;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  country?: string;
  joinedAt?: string;
  date?:ReactNode
}

export type UserFormData = Pick<
  User,
  "name" | "email" | "role" | "country"
>;
