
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

export interface InstitutionDocument {
  id: string;
  name: string;
  type: string;
  size: string;
  url: string;
  status: DocumentStatus;
  uploadedAt: string;
}

export interface InstitutionDetails extends Institution {
  registrationNumber?: string;
  website?: string;
  establishedYear?: number;
  representativeName?: string;
  representativePosition?: string;
  representativeEmail?: string;
  representativePhone?: string;
  submittedAt?: string;
  documents: InstitutionDocument[];
}

export type DocumentStatus =
  | "Pending"
  | "Approved"
  | "Rejected"
  | "Replacement Requested";

export type InstitutionFormData = Pick<
  Institution,
  "name" | "email" | "type" | "country" | "city"
>;
