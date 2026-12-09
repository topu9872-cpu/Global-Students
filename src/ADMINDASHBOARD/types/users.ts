
export type UserRole =
  | "Student"
  | "Teacher"
  | "Mentor"
  | "Institution Admin"
  | "Platform Admin";

export type UserStatus =
  | "Active"
  | "Pending"
  | "Suspended";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  country: string;
  joinedAt: string;
}

export type UserFormData = Pick<
  User,
  "name" | "email" | "role" | "country"
>;
