
export type ReportPeriod = "7d" | "30d" | "90d" | "12m";

export interface ReportStats {
  totalUsers: number;
  newUsers: number;
  totalOpportunities: number;
  totalApplications: number;
  totalRevenue: number;
  revenueGrowth: number;
}

export interface UserGrowthData {
  month: string;
  students: number;
  teachers: number;
}

export interface RevenueData {
  month: string;
  revenue: number;
}

export interface OpportunityData {
  type: string;
  count: number;
}

export interface ResourceData {
  name: string;
  downloads: number;
}

export interface UserGrowthData {
  month: string;
  students: number;
  teachers: number;
}

export interface RevenueData {
  month: string;
  revenue: number;
}

export interface OpportunityData {
  type: string;
  count: number;
}

export interface ResourceData {
  name: string;
  downloads: number;
}

export type ReportStatus = "Ready" | "Processing" | "Failed";
export type ReportFormat = "PDF" | "CSV";

export interface Report {
  id: string;
  name: string;
  description: string;
  category: string;
  dateRange: string;
  generatedAt: string;
  generatedBy: string;
  format: ReportFormat;
  status: ReportStatus;
}