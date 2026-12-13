export type CampaignStatus =
  | "Draft"
  | "Pending Review"
  | "Approved"
  | "Published"
  | "Paused"
  | "Rejected"
  | "Expired";

export type AdPlacement =
  | "Dashboard"
  | "Opportunities"
  | "Library"
  | "Community";

export type AdCampaign = {
  id: string;
  title: string;
  description: string;
  advertiser: string;
  imageUrl: string;
  destinationUrl: string;
  placement: AdPlacement;
  status: CampaignStatus;
  budget: number;
  startDate: string;
  endDate: string;
  impressions: number;
  clicks: number;
  createdAt: string;
};

export type AdProvider = {
  id: string;
  name: string;
  status: "Connected" | "Disconnected";
};

export type AdCategory = {
  id: string;
  name: string;
  blocked: boolean;
};

export type AdReportItem = {
  id: string;
  placement: string;
  reason: string;
  status: "Pending" | "Reviewed" | "Resolved";
};