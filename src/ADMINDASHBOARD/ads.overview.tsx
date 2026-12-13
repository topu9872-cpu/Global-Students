import {
  Eye,
  MousePointerClick,
  Percent,
  DollarSign,
  Megaphone,
  Clock,
} from "lucide-react";
import { initialCampaigns } from "./ads.main";

const AdsOverview = () => {
  const impressions = initialCampaigns.reduce(
    (total, campaign) => total + campaign.impressions,
    0,
  );

  const clicks = initialCampaigns.reduce(
    (total, campaign) => total + campaign.clicks,
    0,
  );

  const revenue = initialCampaigns
    .filter((campaign) => campaign.status === "Published")
    .reduce((total, campaign) => total + campaign.budget, 0);

  const ctr = impressions ? (clicks / impressions) * 100 : 0;

  const stats = [
    {
      label: "Total Campaigns",
      value: initialCampaigns.length.toString(),
      icon: Megaphone,
    },
    {
      label: "Total Impressions",
      value: impressions.toLocaleString(),
      icon: Eye,
    },
    {
      label: "Total Clicks",
      value: clicks.toLocaleString(),
      icon: MousePointerClick,
    },
    {
      label: "Click-through Rate",
      value: `${ctr.toFixed(2)}%`,
      icon: Percent,
    },
    {
      label: "Published Budget",
      value: `$${revenue.toLocaleString()}`,
      icon: DollarSign,
    },
    {
      label: "Pending Review",
      value: initialCampaigns
        .filter((campaign) => campaign.status === "Pending Review")
        .length.toString(),
      icon: Clock,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.label}
            className="rounded-xl border border-gray-200 bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">{stat.label}</p>
              <Icon size={20} className="text-sky-600" />
            </div>

            <h3 className="mt-3 text-2xl font-semibold text-gray-900">
              {stat.value}
            </h3>
          </div>
        );
      })}
    </div>
  );
};

export default AdsOverview;
