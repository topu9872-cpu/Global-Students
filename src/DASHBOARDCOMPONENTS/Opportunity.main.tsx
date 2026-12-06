// app/page.tsx
"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import OneByOneBack from "@/COMPONENTS/Shere/One_by_one_back";
import {
  Award,
  Briefcase,
  FlaskConical,
  GraduationCap,
  HeartHandshake,
  Plane,
  Trophy,
} from "lucide-react";
import type { CategoryType } from "./Dashboard_Types.ts/Opportunity";
import OpportunityCard from "./Opportunity.Card";
import { CATEGORIES, OPPORTUNITIES } from "./Opportunity.data";
import OpportunityFilters from "./Opportunity.Filters";
import OpportunityToolbar from "./Opportunity.Toolbar";

const OPPORTUNITIES_PER_PAGE = 6;

const getCategoryIcon = (category: CategoryType) => {
  switch (category) {
    case "Scholarships":
      return <GraduationCap className="h-4 w-4" />;
    case "Internships":
      return <Briefcase className="h-4 w-4" />;
    case "Competitions":
      return <Trophy className="h-4 w-4" />;
    case "Exchange Programs":
      return <Plane className="h-4 w-4" />;
    case "Research":
      return <FlaskConical className="h-4 w-4" />;
    case "Volunteering":
      return <HeartHandshake className="h-4 w-4" />;
    default:
      return <Award className="h-4 w-4" />;
  }
};

const ExploreOpportunitiesPage = () => {
  const router = useRouter();

  // Search & category state
  const [searchInput, setSearchInput] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryType>("All Opportunities");
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Sidebar filter draft & applied state
  const [draftCountry, setDraftCountry] = useState("All Countries");
  const [draftType, setDraftType] = useState("All Types");
  const [draftDegree, setDraftDegree] = useState("All Levels");
  const [draftFunding, setDraftFunding] = useState("Any Funding");
  const [draftFullyFundedOnly, setDraftFullyFundedOnly] = useState(false);
  const [draftDeadline, setDraftDeadline] = useState("Any Deadline");

  const [appliedFilters, setAppliedFilters] = useState({
    country: "All Countries",
    type: "All Types",
    degree: "All Levels",
    funding: "Any Funding",
    fullyFundedOnly: false,
    deadline: "Any Deadline",
  });

  // View & saved state
  const [sortBy, setSortBy] = useState<"relevant" | "deadline">("relevant");
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [showSavedOnly, setShowSavedOnly] = useState(false);

  const updateUrl = (updates: Record<string, string | null>) => {
    const url = new URL(window.location.href);
    Object.entries(updates).forEach(([key, value]) => {
      if (value) {
        url.searchParams.set(key, value);
      } else {
        url.searchParams.delete(key);
      }
    });
    router.replace(`${url.pathname}${url.search}${url.hash}`, {
      scroll: false,
    });
  };

  const handleApplyFilters = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const nextSearch = searchInput.trim();
    const nextFilters = {
      country: draftCountry,
      type: draftType,
      degree: draftDegree,
      funding: draftFunding,
      fullyFundedOnly: draftFullyFundedOnly,
      deadline: draftDeadline,
    };

    setAppliedSearch(nextSearch);
    setAppliedFilters(nextFilters);
    updateUrl({
      search: nextSearch || null,
      category:
        selectedCategory === "All Opportunities" ? null : selectedCategory,
      country:
        nextFilters.country === "All Countries" ? null : nextFilters.country,
      type: nextFilters.type === "All Types" ? null : nextFilters.type,
      degree: nextFilters.degree === "All Levels" ? null : nextFilters.degree,
      funding:
        nextFilters.funding === "Any Funding" ? null : nextFilters.funding,
      fullyFundedOnly: nextFilters.fullyFundedOnly ? "true" : null,
      deadline:
        nextFilters.deadline === "Any Deadline" ? null : nextFilters.deadline,
      sort: sortBy === "relevant" ? null : sortBy,
    });
    setIsMobileFiltersOpen(false);
    setCurrentPage(1);
  };

  const handleResetAll = () => {
    setSearchInput("");
    setAppliedSearch("");
    setSelectedCategory("All Opportunities");
    setShowSavedOnly(false);

    const reset = {
      country: "All Countries",
      type: "All Types",
      degree: "All Levels",
      funding: "Any Funding",
      fullyFundedOnly: false,
      deadline: "Any Deadline",
    };
    setDraftCountry(reset.country);
    setDraftType(reset.type);
    setDraftDegree(reset.degree);
    setDraftFunding(reset.funding);
    setDraftFullyFundedOnly(reset.fullyFundedOnly);
    setDraftDeadline(reset.deadline);
    setAppliedFilters(reset);
    updateUrl({
      search: null,
      category: null,
      country: null,
      type: null,
      degree: null,
      funding: null,
      fullyFundedOnly: null,
      deadline: null,
      sort: null,
    });
    setCurrentPage(1);
  };

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
    setCurrentPage(1);
  };

  const handleSortChange = (nextSortBy: "relevant" | "deadline") => {
    setSortBy(nextSortBy);
    updateUrl({ sort: nextSortBy === "relevant" ? null : nextSortBy });
    setCurrentPage(1);
  };

  const handleToggleSavedOnly = () => {
    setShowSavedOnly((prev) => !prev);
    setCurrentPage(1);
  };

  const filteredOpportunities = useMemo(() => {
    const query = appliedSearch.toLowerCase();

    const list = OPPORTUNITIES.filter((item) => {
      if (showSavedOnly && !savedIds.includes(item.id)) return false;

      if (
        selectedCategory !== "All Opportunities" &&
        item.category !== selectedCategory
      ) {
        return false;
      }

      if (query) {
        const matchesTitle = item.title.toLowerCase().includes(query);
        const matchesOrg = item.organization.toLowerCase().includes(query);
        const matchesCountry = item.country.toLowerCase().includes(query);
        if (!matchesTitle && !matchesOrg && !matchesCountry) return false;
      }

      if (
        appliedFilters.country !== "All Countries" &&
        item.country !== appliedFilters.country
      ) {
        return false;
      }

      if (
        appliedFilters.type !== "All Types" &&
        item.category !== appliedFilters.type
      ) {
        return false;
      }

      if (
        appliedFilters.degree !== "All Levels" &&
        item.degreeLevel !== appliedFilters.degree
      ) {
        return false;
      }

      if (
        appliedFilters.funding !== "Any Funding" &&
        item.fundingStatus !== appliedFilters.funding
      ) {
        return false;
      }

      if (appliedFilters.fullyFundedOnly && !item.isFullyFunded) {
        return false;
      }

      if (
        appliedFilters.deadline !== "Any Deadline" &&
        item.deadlineBucket !== appliedFilters.deadline
      ) {
        return false;
      }

      return true;
    });

    if (sortBy === "relevant") {
      return [...list].sort((a, b) => b.relevanceScore - a.relevanceScore);
    }

    return [...list].sort(
      (a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime(),
    );
  }, [
    appliedSearch,
    selectedCategory,
    appliedFilters,
    showSavedOnly,
    savedIds,
    sortBy,
  ]);

  const totalCount = filteredOpportunities.length;
  const totalPages = Math.ceil(totalCount / OPPORTUNITIES_PER_PAGE);
  const paginationItems: Array<number | "ellipsis"> =
    totalPages <= 5
      ? Array.from({ length: totalPages }, (_, index) => index + 1)
      : currentPage <= 3
        ? [1, 2, 3, 4, "ellipsis", totalPages]
        : currentPage >= totalPages - 2
          ? [
              1,
              "ellipsis",
              totalPages - 3,
              totalPages - 2,
              totalPages - 1,
              totalPages,
            ]
          : [
              1,
              "ellipsis",
              currentPage - 1,
              currentPage,
              currentPage + 1,
              "ellipsis",
              totalPages,
            ];
  const firstResultIndex =
    totalCount === 0 ? 0 : (currentPage - 1) * OPPORTUNITIES_PER_PAGE + 1;
  const lastResultIndex = Math.min(
    currentPage * OPPORTUNITIES_PER_PAGE,
    totalCount,
  );
  const paginatedOpportunities = filteredOpportunities.slice(
    (currentPage - 1) * OPPORTUNITIES_PER_PAGE,
    currentPage * OPPORTUNITIES_PER_PAGE,
  );

  // data/opportunities.ts

  return (
    <div className="min-h-screen bg-(--page-bg) text-(--text-primary) transition-colors">
      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b border-(--border-color) bg-(--card-bg) transition-colors">
        {/* Decorative World Map Dots / Skyline Silhouette */}
        <div className="pointer-events-none absolute inset-0 opacity-20">
          <div className="h-full w-full bg-[radial-gradient(var(--accent-color)_1px,transparent_1px)] g-size-[20px_20px]" />
        </div>

        <div className="relative mx-auto grid max-w-360 grid-cols-[auto_1fr] items-center gap-3 px-4 py-5 sm:flex sm:justify-center sm:px-6 lg:px-8 lg:py-6">
          <div className="relative z-10 sm:absolute sm:left-6 sm:top-1/2 sm:-translate-y-1/2 lg:left-8">
            <OneByOneBack />
          </div>

          <div className="w-full max-w-2xl text-left sm:text-center">
            <h1 className="text-lg font-extrabold tracking-tight text-(--text-primary) sm:text-4xl lg:text-[42px]">
              {showSavedOnly ? "Saved Opportunities" : "Explore Opportunities"}
            </h1>
            <p className="mt-2 hidden text-sm font-medium text-(--text-secondary) sm:block sm:text-base">
              Discover scholarships, internships and global programs to build
              your future.
            </p>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <main className="mx-auto max-w-360 px-4 py-6 sm:px-6 lg:px-8">
        {/* Category Pills */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-2 no-scrollbar">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  updateUrl({
                    category:
                      category === "All Opportunities" ? null : category,
                  });
                  setCurrentPage(1);
                }}
                className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? "border-(--accent-color) bg-(--accent-color) text-white shadow-sm"
                    : "border-(--border-color) bg-(--card-bg) text-(--text-secondary) hover:border-(--accent-color) hover:bg-(--page-bg) hover:text-(--accent-color)"
                }`}
              >
                {getCategoryIcon(category)}
                <span>{category}</span>
              </button>
            );
          })}
        </div>

        {/* Sidebar + Results Grid */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <OpportunityFilters
            isMobileFiltersOpen={isMobileFiltersOpen}
            draftCountry={draftCountry}
            setDraftCountry={setDraftCountry}
            draftType={draftType}
            setDraftType={setDraftType}
            draftDegree={draftDegree}
            setDraftDegree={setDraftDegree}
            draftFunding={draftFunding}
            setDraftFunding={setDraftFunding}
            draftFullyFundedOnly={draftFullyFundedOnly}
            setDraftFullyFundedOnly={setDraftFullyFundedOnly}
            draftDeadline={draftDeadline}
            setDraftDeadline={setDraftDeadline}
            onResetAll={handleResetAll}
            onApplyFilters={() => handleApplyFilters()}
            onClose={() => setIsMobileFiltersOpen(false)}
          />

          {/* Right Results Area */}
          <div className="min-w-0 lg:col-span-9">
            <OpportunityToolbar
              firstResultIndex={firstResultIndex}
              lastResultIndex={lastResultIndex}
              totalCount={totalCount}
              isMobileFiltersOpen={isMobileFiltersOpen}
              onOpenFilters={() => setIsMobileFiltersOpen(true)}
              searchInput={searchInput}
              setSearchInput={setSearchInput}
              onApplyFilters={() => handleApplyFilters()}
              sortBy={sortBy}
              onSortChange={handleSortChange}
              viewMode={viewMode}
              setViewMode={setViewMode}
              showSavedOnly={showSavedOnly}
              onToggleSavedOnly={handleToggleSavedOnly}
              savedCount={savedIds.length}
            />

            {/* Cards */}
            {filteredOpportunities.length === 0 ? (
              <div className="rounded-2xl border border-(--border-color) bg-(--card-bg) p-12 text-center">
                <p className="text-base font-semibold text-(--text-primary)">
                  No opportunities match your current filters.
                </p>
                <p className="mt-1 text-sm text-(--text-secondary)">
                  Try clearing a filter or clicking Reset All.
                </p>
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="mt-4 rounded-lg bg-(--accent-color) px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
                    : "space-y-4"
                }
              >
                {paginatedOpportunities.map((opportunity) => (
                  <OpportunityCard
                    key={opportunity.id}
                    opportunity={opportunity}
                    isSaved={savedIds.includes(opportunity.id)}
                    viewMode={viewMode}
                    onToggleSave={toggleSave}
                  />
                ))}
              </div>
            )}

            {totalPages > 1 && (
              <nav
                aria-label="Opportunity pages"
                className="mt-6 flex flex-wrap items-center justify-center gap-2"
              >
                <button
                  type="button"
                  onClick={() =>
                    setCurrentPage((page) => Math.max(1, page - 1))
                  }
                  disabled={currentPage === 1}
                  className="rounded-lg border border-(--border-color) bg-(--card-bg) px-3 py-2 text-sm font-medium text-(--text-primary) transition hover:bg-(--page-bg) disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Previous
                </button>
                {paginationItems.map((item, index) =>
                  item === "ellipsis" ? (
                    <span
                      key={`ellipsis-${index}`}
                      aria-hidden="true"
                      className="px-1 text-(--text-secondary)"
                    >
                      …
                    </span>
                  ) : (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setCurrentPage(item)}
                      aria-current={currentPage === item ? "page" : undefined}
                      aria-label={`Page ${item}`}
                      className={`min-w-10 rounded-lg border px-3 py-2 text-sm font-semibold transition ${
                        currentPage === item
                          ? "border-(--accent-color) bg-(--accent-color) text-white"
                          : "border-(--border-color) bg-(--card-bg) text-(--text-primary) hover:bg-(--page-bg)"
                      }`}
                    >
                      {item}
                    </button>
                  ),
                )}
                <button
                  type="button"
                  onClick={() =>
                    setCurrentPage((page) => Math.min(totalPages, page + 1))
                  }
                  disabled={currentPage === totalPages}
                  className="rounded-lg border border-(--border-color) bg-(--card-bg) px-3 py-2 text-sm font-medium text-(--text-primary) transition hover:bg-(--page-bg) disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Next
                </button>
              </nav>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ExploreOpportunitiesPage;
