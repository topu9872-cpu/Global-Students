
import { Megaphone } from "lucide-react";


import type {
  AdCampaign,
  AdProvider,
  AdCategory,
  AdReportItem,
} from "@/ADMINDASHBOARD/types/Ads";
import AdsOverview from "./ads.overview";
import AdsManagement from "./ads.management";

export const initialCampaigns: AdCampaign[] = [
  {
    id: "AD-1001",
    title: "Learn Web Development",
    description: "Build practical web development skills with expert courses.",
    advertiser: "Code Academy",
    imageUrl:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900",
    destinationUrl: "https://example.com/courses",
    placement: "Dashboard",
    status: "Published",
    budget: 500,
    startDate: "2026-12-01",
    endDate: "2027-01-01",
    impressions: 125000,
    clicks: 2450,
    createdAt: "2026-11-28",
  },
  {
    id: "AD-1002",
    title: "Scholarship Opportunities",
    description: "Explore scholarships and study opportunities worldwide.",
    advertiser: "Global Education",
    imageUrl:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=900",
    destinationUrl: "https://example.com/scholarships",
    placement: "Opportunities",
    status: "Pending Review",
    budget: 300,
    startDate: "2026-12-20",
    endDate: "2027-01-20",
    impressions: 0,
    clicks: 0,
    createdAt: "2026-12-10",
  },
  {
    id: "AD-1003",
    title: "Online Learning Resources",
    description: "Discover useful books and learning materials.",
    advertiser: "Learning Hub",
    imageUrl:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=900",
    destinationUrl: "https://example.com/resources",
    placement: "Library",
    status: "Paused",
    budget: 200,
    startDate: "2026-12-05",
    endDate: "2027-01-05",
    impressions: 76000,
    clicks: 1120,
    createdAt: "2026-12-02",
  },
];

export const adProviders: AdProvider[] = [
  { id: "1", name: "Google AdSense", status: "Disconnected" },
  { id: "2", name: "Other Ad Network", status: "Disconnected" },
];

export const adCategories: AdCategory[] = [
  { id: "1", name: "Gambling", blocked: true },
  { id: "2", name: "Adult Content", blocked: true },
  { id: "3", name: "Alcohol and Tobacco", blocked: true },
  { id: "4", name: "Education", blocked: false },
  { id: "5", name: "Technology", blocked: false },
];

export const adReportItems: AdReportItem[] = [
  {
    id: "RPT-1001",
    placement: "Student Dashboard",
    reason: "Inappropriate advertisement",
    status: "Pending",
  },
  {
    id: "RPT-1002",
    placement: "Community",
    reason: "Misleading advertisement",
    status: "Reviewed",
  },
];


const AdsManagementPage = () => {
  return (
    <div className="space-y-7">
      <div>
        <div className="flex items-center gap-2">
          <Megaphone size={24} className="text-sky-600" />
          <h1 className="text-2xl font-semibold text-gray-900">
            Ad Management
          </h1>
        </div>

        <p className="mt-2 text-sm text-gray-500">
          Create advertising campaigns, manage placements, review performance
          and control advertisement safety.
        </p>
      </div>

      <AdsOverview />
      <AdsManagement />
    </div>
  );
};

export default AdsManagementPage;