import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Clock,
  ExternalLink,
  Globe,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Users,
} from "lucide-react";
import type { OpportunityDetail } from "./Dashboard_Types.ts/Opportunity.Details";

interface OpportunityDetailsSidebarProps {
  opportunity: OpportunityDetail;
}

const OpportunityDetailsSidebar = ({
  opportunity,
}: OpportunityDetailsSidebarProps) => (
  <aside className="space-y-5 lg:col-span-4">
    <section className="rounded-2xl border border-(--border-color) bg-(--card-bg) p-6 shadow-xs transition-colors">
      <div className="flex items-center gap-2.5">
        <span className="h-6 w-1 rounded-full bg-(--accent-color)" />
        <h2 className="text-lg font-bold text-(--text-primary)">
          Opportunity Details
        </h2>
      </div>

      <dl className="mt-5 space-y-4">
        <div className="flex items-start gap-3.5">
          <Globe className="mt-0.5 h-5 w-5 shrink-0 text-(--accent-color)" />
          <div>
            <dt className="text-xs font-bold text-(--text-primary)">
              Organization
            </dt>
            <dd className="text-sm text-(--text-secondary)">
              {opportunity.organization}
            </dd>
          </div>
        </div>

        <div className="flex items-start gap-3.5">
          <Users className="mt-0.5 h-5 w-5 shrink-0 text-(--accent-color)" />
          <div>
            <dt className="text-xs font-bold text-(--text-primary)">
              Opportunity Type
            </dt>
            <dd className="text-sm text-(--text-secondary)">
              {opportunity.opportunityType}
            </dd>
          </div>
        </div>

        <div className="flex items-start gap-3.5">
          <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-(--accent-color)" />
          <div>
            <dt className="text-xs font-bold text-(--text-primary)">
              Location
            </dt>
            <dd className="text-sm text-(--text-secondary)">
              {opportunity.location}
            </dd>
          </div>
        </div>

        <div className="flex items-start gap-3.5">
          <Clock className="mt-0.5 h-5 w-5 shrink-0 text-(--accent-color)" />
          <div>
            <dt className="text-xs font-bold text-(--text-primary)">
              Duration
            </dt>
            <dd className="text-sm text-(--text-secondary)">
              {opportunity.duration}
            </dd>
          </div>
        </div>

        <div className="flex items-start gap-3.5">
          <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-(--accent-color)" />
          <div>
            <dt className="text-xs font-bold text-(--text-primary)">
              Deadline
            </dt>
            <dd className="text-sm text-(--text-secondary)">
              {opportunity.deadline}
            </dd>
          </div>
        </div>

        <div className="flex items-start gap-3.5">
          <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-(--accent-color)" />
          <div>
            <dt className="text-xs font-bold text-(--text-primary)">
              Funding Type
            </dt>
            <dd className="text-sm text-(--text-secondary)">
              {opportunity.fundingType}
            </dd>
          </div>
        </div>
      </dl>

      <a
        href={opportunity.officialUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-6 flex items-center justify-between gap-3 rounded-xl border border-(--accent-color) bg-(--accent-soft) p-4 transition hover:opacity-90"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-(--accent-color) text-white">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-(--text-primary)">
              Official Source
            </p>
            <p className="text-xs leading-snug text-(--text-secondary)">
              This opportunity is provided by the{" "}
              {opportunity.organizationShort}.
            </p>
          </div>
        </div>
        <ExternalLink className="h-4 w-4 shrink-0 text-(--accent-color)" />
      </a>
    </section>

    <section className="rounded-2xl border border-(--border-color) bg-(--card-bg) p-6 shadow-xs transition-colors">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="h-6 w-1 rounded-full bg-(--accent-color)" />
          <h2 className="text-lg font-bold text-(--text-primary)">
            Related Opportunities
          </h2>
        </div>
        <Link
          href="/opportunities"
          className="inline-flex items-center gap-1 text-xs font-semibold text-(--accent-color) hover:underline"
        >
          <span>View All</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="mt-4 space-y-3">
        {opportunity.relatedOpportunities.map((related) => (
          <Link
            key={related.id}
            href={`/opportunities/${related.id}`}
            className="flex items-center justify-between gap-3 rounded-xl border border-(--border-color) bg-(--card-bg) p-3 transition hover:border-(--accent-color) hover:bg-(--page-bg)"
          >
            <div className="flex items-center gap-3">
              <div
                style={{ backgroundColor: related.logoBg }}
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold text-white"
              >
                {related.logoText}
              </div>

              <div>
                <h3 className="line-clamp-2 text-sm font-bold leading-snug text-(--text-primary)">
                  {related.title}
                </h3>
                <span
                  className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${related.badgeColor}`}
                >
                  {related.type}
                </span>
                <div className="mt-1.5 flex items-center gap-2 text-[11px] text-(--text-secondary)">
                  <span className="inline-flex items-center gap-0.5">
                    <MapPin className="h-3 w-3" />
                    {related.location}
                  </span>
                  <span className="inline-flex items-center gap-0.5">
                    <Calendar className="h-3 w-3" />
                    {related.deadline}
                  </span>
                </div>
              </div>
            </div>

            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-(--border-color) text-(--text-secondary)">
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  </aside>
);

export default OpportunityDetailsSidebar;
