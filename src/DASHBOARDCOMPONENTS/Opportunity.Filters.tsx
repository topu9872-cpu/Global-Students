import type { Dispatch, SetStateAction } from "react";
import { ChevronLeft, Filter, RotateCcw, Search } from "lucide-react";

interface OpportunityFiltersProps {
  isMobileFiltersOpen: boolean;
  draftCountry: string;
  setDraftCountry: Dispatch<SetStateAction<string>>;
  draftType: string;
  setDraftType: Dispatch<SetStateAction<string>>;
  draftDegree: string;
  setDraftDegree: Dispatch<SetStateAction<string>>;
  draftFunding: string;
  setDraftFunding: Dispatch<SetStateAction<string>>;
  draftFullyFundedOnly: boolean;
  setDraftFullyFundedOnly: Dispatch<SetStateAction<boolean>>;
  draftDeadline: string;
  setDraftDeadline: Dispatch<SetStateAction<string>>;
  onResetAll: () => void;
  onApplyFilters: () => void;
  onClose: () => void;
}

const OpportunityFilters = ({
  isMobileFiltersOpen,
  draftCountry,
  setDraftCountry,
  draftType,
  setDraftType,
  draftDegree,
  setDraftDegree,
  draftFunding,
  setDraftFunding,
  draftFullyFundedOnly,
  setDraftFullyFundedOnly,
  draftDeadline,
  setDraftDeadline,
  onResetAll,
  onApplyFilters,
  onClose,
}: OpportunityFiltersProps) => {
  return (
    <>
      {isMobileFiltersOpen && (
        <button
          type="button"
          aria-label="Close filters"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
        />
      )}
      <aside
        role={isMobileFiltersOpen ? "dialog" : undefined}
        aria-modal={isMobileFiltersOpen ? true : undefined}
        aria-label="Opportunity filters"
        className={`min-w-0 rounded-2xl border border-(--border-color) bg-(--card-bg) shadow-xs transition-colors lg:static lg:col-span-3 lg:block lg:h-fit lg:w-auto lg:max-w-none lg:overflow-visible lg:rounded-2xl lg:p-5 ${
          isMobileFiltersOpen
            ? "fixed inset-y-0 left-0 z-50 block h-screen w-80 max-w-[85vw] overflow-y-auto rounded-none p-4 shadow-2xl"
            : "hidden"
        }`}
      >
        <div className="flex items-center justify-between border-b border-(--border-color) pb-3.5">
          <div className="flex min-w-0 items-center gap-2 font-bold text-(--text-primary)">
            <Filter className="h-4 w-4 text-(--accent-color)" />
            <span className="text-sm">Filters</span>
          </div>
          <button
            type="button"
            onClick={onResetAll}
            aria-label="Reset all filters"
            className="flex shrink-0 items-center gap-1 text-xs font-semibold text-(--accent-color) hover:underline"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset All</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="rounded-lg p-1.5 text-(--text-secondary) transition hover:bg-(--page-bg) lg:hidden"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-(--text-primary)">
              Country
            </label>
            <select
              value={draftCountry}
              onChange={(e) => setDraftCountry(e.target.value)}
              className="w-full min-w-0 rounded-lg border border-(--border-color) bg-(--page-bg) px-3 py-2 text-sm text-(--text-primary) focus:border-(--accent-color) focus:bg-(--card-bg) focus:outline-none"
            >
              <option>All Countries</option>
              <option>Germany</option>
              <option>Europe</option>
              <option>USA</option>
              <option>UK</option>
              <option>Global</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-(--text-primary)">
              Opportunity Type
            </label>
            <select
              value={draftType}
              onChange={(e) => setDraftType(e.target.value)}
              className="w-full min-w-0 rounded-lg border border-(--border-color) bg-(--page-bg) px-3 py-2 text-sm text-(--text-primary) focus:border-(--accent-color) focus:bg-(--card-bg) focus:outline-none"
            >
              <option>All Types</option>
              <option>Scholarships</option>
              <option>Internships</option>
              <option>Competitions</option>
              <option>Exchange Programs</option>
              <option>Research</option>
              <option>Volunteering</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-(--text-primary)">
              Degree Level
            </label>
            <select
              value={draftDegree}
              onChange={(e) => setDraftDegree(e.target.value)}
              className="w-full min-w-0 rounded-lg border border-(--border-color) bg-(--page-bg) px-3 py-2 text-sm text-(--text-primary) focus:border-(--accent-color) focus:bg-(--card-bg) focus:outline-none"
            >
              <option>All Levels</option>
              <option>Bachelor&apos;s</option>
              <option>Master&apos;s</option>
              <option>PhD</option>
              <option>Any Level</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-(--text-primary)">
              Funding Type
            </label>
            <select
              value={draftFunding}
              onChange={(e) => setDraftFunding(e.target.value)}
              className="w-full min-w-0 rounded-lg border border-(--border-color) bg-(--page-bg) px-3 py-2 text-sm text-(--text-primary) focus:border-(--accent-color) focus:bg-(--card-bg) focus:outline-none"
            >
              <option>Any Funding</option>
              <option>Fully Funded</option>
              <option>Paid</option>
              <option>Free</option>
              <option>Voluntary</option>
            </select>
          </div>

          <div className="flex items-center justify-between gap-1 pt-1">
            <span className="text-xs font-semibold text-(--text-primary)">
              Fully Funded Only
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={draftFullyFundedOnly}
              onClick={() => setDraftFullyFundedOnly((prev) => !prev)}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                draftFullyFundedOnly
                  ? "bg-(--accent-color)"
                  : "bg-(--border-color)"
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                  draftFullyFundedOnly ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-(--text-primary)">
              Deadline
            </label>
            <select
              value={draftDeadline}
              onChange={(e) => setDraftDeadline(e.target.value)}
              className="w-full min-w-0 rounded-lg border border-(--border-color) bg-(--page-bg) px-3 py-2 text-sm text-(--text-primary) focus:border-(--accent-color) focus:bg-(--card-bg) focus:outline-none"
            >
              <option>Any Deadline</option>
              <option>This Month</option>
              <option>Next 3 Months</option>
              <option>Later</option>
            </select>
          </div>

          <button
            type="button"
            onClick={onApplyFilters}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-(--accent-color) px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            <Search className="h-4 w-4" />
            <span>Apply Filters</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default OpportunityFilters;
