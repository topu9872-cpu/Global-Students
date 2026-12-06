// types/opportunity.ts
export type CategoryType =
  | "All Opportunities"
  | "Scholarships"
  | "Internships"
  | "Competitions"
  | "Exchange Programs"
  | "Research"
  | "Volunteering";

export type BadgeType = "Featured" | "Popular" | "New";

export interface Opportunity {
  id: string;
  title: string;
  organization: string;
  logoText: string;
  logoBg: string;
  logoColor: string;
  badge?: BadgeType;
  category: Exclude<CategoryType, "All Opportunities">;
  country: string;
  degreeLevel: "Bachelor's" | "Master's" | "PhD" | "Any Level";
  fundingStatus: string;
  isFullyFunded: boolean;
  deadline: string;
  deadlineBucket: "This Month" | "Next 3 Months" | "Later";
  officialUrl: string;
  detailsUrl: string;
  relevanceScore: number;
}