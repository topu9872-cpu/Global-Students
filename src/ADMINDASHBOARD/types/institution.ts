
export type InstitutionType =
  | "School"
  | "College"
  | "University"
  | "Training Center";

export type InstitutionStatus =
  | "Active"
  | "Pending"
  | "Suspended";

export interface Institution {
  id: string;
  name: string;
  email: string;
  type: InstitutionType;
  country: string;
  city: string;
  students: number;
  status: InstitutionStatus;
  joinedAt: string;
}

export type InstitutionFormData = Pick<
  Institution,
  "name" | "email" | "type" | "country" | "city"
>;
