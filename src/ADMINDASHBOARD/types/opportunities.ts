
export type OpportunityType =
  | "Scholarship"
  | "Internship"
  | "Job"
  | "Competition"
  | "Event";

export type OpportunityStatus =
  | "Published"
  | "Draft"
  | "Pending"
  | "Expired";

export interface Opportunity {
  id: string;
  title: string;
  organization: string;
  type: OpportunityType;
  country: string;
  deadline: string;
  applicants: number;
  status: OpportunityStatus;
  createdAt: string;
}
