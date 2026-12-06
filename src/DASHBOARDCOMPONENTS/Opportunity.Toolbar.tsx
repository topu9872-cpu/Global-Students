import type { Dispatch, SetStateAction } from "react";
import {
  Bookmark,
  ChevronRight,
  Filter,
  LayoutGrid,
  List,
  Search,
} from "lucide-react";

type SortBy = "relevant" | "deadline";
type ViewMode = "grid" | "list";

interface OpportunityToolbarProps {
  firstResultIndex: number;
  lastResultIndex: number;
  totalCount: number;
  isMobileFiltersOpen: boolean;
  onOpenFilters: () => void;
  searchInput: string;
  setSearchInput: Dispatch<SetStateAction<string>>;
  onApplyFilters: () => void;
  sortBy: SortBy;
  onSortChange: (sortBy: SortBy) => void;
  viewMode: ViewMode;
  setViewMode: Dispatch<SetStateAction<ViewMode>>;
  showSavedOnly: boolean;
  onToggleSavedOnly: () => void;
  savedCount: number;
}

const OpportunityToolbar = ({
  firstResultIndex,
  lastResultIndex,
  totalCount,
  isMobileFiltersOpen,
  onOpenFilters,
  searchInput,
  setSearchInput,
  onApplyFilters,
  sortBy,
  onSortChange,
  viewMode,
  setViewMode,
  showSavedOnly,
  onToggleSavedOnly,
  savedCount,
}: OpportunityToolbarProps) => (
  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
    <p className="text-sm font-semibold text-(--text-primary)">
      Showing {firstResultIndex}–{lastResultIndex} of {totalCount} opportunities
    </p>

    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={onOpenFilters}
        aria-expanded={isMobileFiltersOpen}
        aria-label="Open opportunity filters"
        className="inline-flex items-center gap-1.5 rounded-lg border border-(--border-color) bg-(--card-bg) px-3 py-2 text-xs font-semibold text-(--text-primary) transition hover:bg-(--page-bg) lg:hidden"
      >
        <Filter className="h-4 w-4" />
        <span>Filters</span>
        <ChevronRight className="h-4 w-4" />
      </button>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          onApplyFilters();
        }}
        className="flex w-full items-center rounded-lg border border-(--border-color) bg-(--card-bg) p-1 sm:w-80 lg:w-96"
      >
        <div className="flex min-w-0 flex-1 items-center gap-2 px-2">
          <Search className="h-4 w-4 shrink-0 text-(--text-secondary)" />
          <input
            type="text"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Search opportunities..."
            aria-label="Search opportunities"
            className="w-full min-w-0 bg-transparent text-xs text-(--text-primary) placeholder:text-(--text-secondary) focus:outline-none sm:text-sm"
          />
        </div>
        <button
          type="submit"
          className="rounded-md bg-(--accent-color) px-3 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
        >
          Search
        </button>
      </form>

      <select
        value={sortBy}
        onChange={(event) => onSortChange(event.target.value as SortBy)}
        className="rounded-lg border border-(--border-color) bg-(--card-bg) px-3 py-2 text-xs font-medium text-(--text-primary) focus:border-(--accent-color) focus:outline-none sm:text-sm"
      >
        <option value="relevant">Most Relevant</option>
        <option value="deadline">Earliest Deadline</option>
      </select>

      <div className="flex items-center rounded-lg border border-(--border-color) bg-(--card-bg) p-0.5">
        <button
          type="button"
          aria-label="Grid view"
          onClick={() => setViewMode("grid")}
          className={`rounded-md p-1.5 transition ${
            viewMode === "grid"
              ? "bg-(--accent-color) text-white"
              : "text-(--text-secondary) hover:text-(--text-primary)"
          }`}
        >
          <LayoutGrid className="h-4 w-4" />
        </button>
        <button
          type="button"
          aria-label="List view"
          onClick={() => setViewMode("list")}
          className={`rounded-md p-1.5 transition ${
            viewMode === "list"
              ? "bg-(--accent-color) text-white"
              : "text-(--text-secondary) hover:text-(--text-primary)"
          }`}
        >
          <List className="h-4 w-4" />
        </button>
      </div>

      <button
        type="button"
        onClick={onToggleSavedOnly}
        className={`flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
          showSavedOnly
            ? "border-(--accent-color) bg-(--accent-color) text-white"
            : "border-(--border-color) bg-(--card-bg) text-(--text-primary) hover:bg-(--page-bg)"
        }`}
      >
        <Bookmark className="h-4 w-4" />
        <span>
          {!showSavedOnly
            ? `Saved Opportunities (${savedCount})`
            : "All Opportunities"}
        </span>
      </button>
    </div>
  </div>
);

export default OpportunityToolbar;
