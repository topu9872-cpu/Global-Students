import {
  Bookmark,
  Calendar,
  ExternalLink,
  MapPin,
  Star,
} from "lucide-react";
import type { Opportunity } from "./Dashboard_Types.ts/Opportunity";

interface OpportunityCardProps {
  opportunity: Opportunity;
  isSaved: boolean;
  viewMode: "grid" | "list";
  onToggleSave: (id: string) => void;
}

const getBadgeStyles = (badge?: Opportunity["badge"]) => {
  switch (badge) {
    case "Featured":
      return "bg-(--accent-color) text-white border-(--accent-color)";
    case "Popular":
      return "bg-(--accent-soft) text-(--accent-color) border-(--accent-color)";
    case "New":
      return "bg-(--page-bg) text-(--accent-color) border-(--accent-color)";
    default:
      return "";
  }
};

const OpportunityCard = ({
  opportunity,
  isSaved,
  viewMode,
  onToggleSave,
}: OpportunityCardProps) => {
  return (
    <article
      className={`flex flex-col justify-between rounded-2xl border border-(--border-color) bg-(--card-bg) p-3 shadow-xs transition-colors hover:border-(--accent-color) hover:shadow-md ${
        viewMode === "list" ? "sm:flex-row sm:items-center sm:gap-6" : ""
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div
              style={{
                backgroundColor: opportunity.logoBg,
                color: opportunity.logoColor,
              }}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[11px] font-extrabold shadow-2xs"
            >
              {opportunity.logoText}
            </div>

            {opportunity.badge && (
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${getBadgeStyles(
                  opportunity.badge,
                )}`}
              >
                {opportunity.badge}
              </span>
            )}
          </div>

          <button
            type="button"
            aria-label={`Save ${opportunity.title}`}
            onClick={() => onToggleSave(opportunity.id)}
            className="rounded-lg p-1 text-(--text-secondary) transition hover:bg-(--page-bg) hover:text-(--accent-color)"
          >
            <Bookmark
              className={`h-4 w-4 ${
                isSaved ? "fill-(--accent-color) text-(--accent-color)" : ""
              }`}
            />
          </button>
        </div>

        <h2 className="mt-2.5 line-clamp-2 text-sm font-bold leading-snug text-(--text-primary)">
          {opportunity.title}
        </h2>
        <p className="mt-1 text-xs font-medium text-(--text-secondary)">
          {opportunity.organization}
        </p>

        <div className="mt-2 space-y-1 text-xs text-(--text-secondary)">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-(--text-secondary)" />
              {opportunity.country}
            </span>
            <span className="text-(--border-color)">|</span>
            <span className="inline-flex items-center gap-1 font-medium text-(--text-primary)">
              <Star className="h-3.5 w-3.5 fill-(--accent-color) text-(--accent-color)" />
              {opportunity.fundingStatus}
            </span>
          </div>

          <div className="flex items-center gap-1 text-(--text-secondary)">
            <Calendar className="h-3.5 w-3.5 text-(--text-secondary)" />
            <span>Deadline: {opportunity.deadline}</span>
          </div>
        </div>
      </div>

      <div
        className={`mt-3 flex items-center justify-between gap-2 border-t border-(--border-color) pt-2.5 ${
          viewMode === "list"
            ? "sm:mt-0 sm:shrink-0 sm:border-t-0 sm:pt-0"
            : ""
        }`}
      >
        <a
          href={opportunity.officialUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-xs font-semibold text-(--text-secondary) transition hover:text-(--accent-color)"
        >
          <span>Source</span>
          <ExternalLink className="h-3 w-3" />
        </a>

        <a
          href={opportunity.detailsUrl}
          className="inline-flex items-center gap-1 rounded-lg bg-(--accent-color) px-3 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
        >
          <span>Details</span>
          <span>→</span>
        </a>
      </div>
    </article>
  );
};

export default OpportunityCard;
