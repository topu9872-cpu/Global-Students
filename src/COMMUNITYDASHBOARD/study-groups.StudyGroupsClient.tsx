"use client";

import React, { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  Users,
  Plus,
  Search,
  Lock,
  Globe,
  BookOpen,
  X,
  GraduationCap,
  Check,
  Compass,
  FolderHeart,
  Crown,
} from "lucide-react";
import {
  initialGroups,
  StudyGroup,
  TAB_PARAM_MAP,
  TAB_TO_PARAM,
  TabType,
} from "./Types/study-groups";
import CreateGroupModal from "./study-groups.CreateGroupModal";

export default function StudyGroupsClient() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Derive activeTab directly from URL query (?tab=discover | joined | created)
  const activeTab: TabType = useMemo(() => {
    const param = searchParams.get("tab")?.toLowerCase() ?? "discover";
    return TAB_PARAM_MAP[param] ?? "Discover";
  }, [searchParams]);

  const handleTabChange = (tab: TabType) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("tab", TAB_TO_PARAM[tab]);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const [groups, setGroups] = useState<StudyGroup[]>(initialGroups);
  const [search, setSearch] = useState("");
  const [showCreate, setShowCreate] = useState(false);

  const filteredGroups = useMemo(() => {
    return groups.filter((group) => {
      const matchesTab =
        activeTab === "Discover" ||
        (activeTab === "My Groups" && group.joined) ||
        (activeTab === "Created" && group.owner === "You");

      const matchesSearch =
        `${group.name} ${group.description} ${group.category} ${group.owner}`
          .toLowerCase()
          .includes(search.toLowerCase());

      return matchesTab && matchesSearch;
    });
  }, [groups, activeTab, search]);

  const handleCreateGroup = (newGroup: StudyGroup) => {
    setGroups((current) => [newGroup, ...current]);
    handleTabChange("Created");
    setSearch("");
    setShowCreate(false);
  };

  const toggleJoin = (id: number) => {
    setGroups((current) =>
      current.map((group) => {
        if (group.id !== id) return group;
        const nextJoined = !group.joined;
        return {
          ...group,
          joined: nextJoined,
          members: Math.max(0, group.members + (nextJoined ? 1 : -1)),
        };
      }),
    );
  };

  const totalMembers = useMemo(
    () => groups.reduce((acc, g) => acc + g.members, 0),
    [groups],
  );

  const navItems = [
    {
      id: "Discover" as const,
      label: "Discover Cohorts",
      icon: Compass,
      count: groups.length,
    },
    {
      id: "My Groups" as const,
      label: "Joined Groups",
      icon: FolderHeart,
      count: groups.filter((g) => g.joined).length,
    },
    {
      id: "Created" as const,
      label: "Created by Me",
      icon: Crown,
      count: groups.filter((g) => g.owner === "You").length,
    },
  ];

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:py-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Sidebar Navigation & Stats */}
        <aside className="space-y-6 lg:col-span-3">
          <div className="lg:sticky lg:top-6 lg:space-y-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-(--bg-secondary) px-3 py-1 text-xs font-semibold text-(--accent-color)">
                Peer Learning Hub
              </span>
              <h1 className="mt-3 text-2xl font-bold tracking-tight text-(--text-primary)">
                Study Groups
              </h1>
              <p className="mt-1.5 text-sm leading-relaxed text-(--text-secondary)">
                Collaborate in small, focused cohorts with shared weekly goals.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowCreate(true)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-(--accent-color) px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-90 active:scale-[0.99]"
            >
              <Plus size={18} />
              Create New Group
            </button>

            {/* Vertical Navigation */}
            <nav className="space-y-1 rounded-2xl border border-(--border-color) bg-(--card-bg) p-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleTabChange(item.id)}
                    className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-(--bg-secondary) font-semibold text-(--accent-color)"
                        : "text-(--text-secondary) hover:bg-(--bg-secondary)/50 hover:text-(--text-primary)"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon
                        size={17}
                        className={
                          isActive
                            ? "text-(--accent-color)"
                            : "text-(--text-secondary)"
                        }
                      />
                      {item.label}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs ${
                        isActive
                          ? "bg-(--accent-color) text-white"
                          : "bg-(--bg-secondary) text-(--text-secondary)"
                      }`}
                    >
                      {item.count}
                    </span>
                  </button>
                );
              })}
            </nav>

            {/* Compact Community Pulse Card */}
            <div className="rounded-2xl border border-(--border-color) bg-(--card-bg) p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-(--text-secondary)">
                Community Pulse
              </p>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-(--bg-secondary) p-3">
                  <Users size={16} className="text-(--accent-color)" />
                  <p className="mt-1.5 text-lg font-bold text-(--text-primary)">
                    {totalMembers.toLocaleString()}
                  </p>
                  <p className="text-[11px] text-(--text-secondary)">
                    Learners
                  </p>
                </div>
                <div className="rounded-xl bg-(--bg-secondary) p-3">
                  <BookOpen size={16} className="text-(--accent-color)" />
                  <p className="mt-1.5 text-lg font-bold text-(--text-primary)">
                    {groups.length}
                  </p>
                  <p className="text-[11px] text-(--text-secondary)">
                    Active Circles
                  </p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Right Main Content Stream */}
        <section className="space-y-6 lg:col-span-9">
          <div className="flex flex-col gap-3 rounded-2xl border border-(--border-color) bg-(--card-bg) p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-bold text-(--text-primary)">
                {activeTab === "Discover"
                  ? "Explore Study Circles"
                  : activeTab === "My Groups"
                    ? "Your Active Cohorts"
                    : "Groups You Lead"}
              </h2>
              <p className="text-xs text-(--text-secondary)">
                Showing {filteredGroups.length}{" "}
                {filteredGroups.length === 1 ? "group" : "groups"}
              </p>
            </div>

            <div className="flex h-10 w-full items-center gap-2 rounded-xl border border-(--border-color) bg-(--bg-primary) px-3.5 sm:max-w-xs">
              <Search size={16} className="shrink-0 text-(--text-secondary)" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter by title, topic, or lead..."
                className="w-full bg-transparent text-sm text-(--text-primary) outline-none placeholder:text-(--text-secondary)"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="text-(--text-secondary) hover:text-(--text-primary)"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>

          {filteredGroups.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {filteredGroups.map((group) => (
                <article
                  key={group.id}
                  className="group flex flex-col justify-between rounded-2xl border border-(--border-color) bg-(--card-bg) p-4 transition-all hover:border-(--accent-color)/40 hover:shadow-md"
                >
                  <div className="flex gap-4">
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-(--bg-secondary) sm:h-28 sm:w-28">
                      <img
                        src={group.image}
                        alt={group.name}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span
                        title={group.visibility}
                        className="absolute bottom-1.5 left-1.5 flex items-center gap-1 rounded-md bg-black/70 px-1.5 py-0.5 text-[10px] font-medium text-white backdrop-blur-xs"
                      >
                        {group.visibility === "Private" ? (
                          <Lock size={10} />
                        ) : (
                          <Globe size={10} />
                        )}
                        {group.visibility}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate rounded-md bg-(--bg-secondary) px-2 py-0.5 text-[11px] font-semibold text-(--accent-color)">
                          {group.category}
                        </span>
                        <span className="shrink-0 text-[11px] text-(--text-secondary)">
                          Lead: {group.owner}
                        </span>
                      </div>

                      <h3 className="mt-1.5 truncate text-base font-bold text-(--text-primary)">
                        {group.name}
                      </h3>

                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-(--text-secondary)">
                        {group.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-(--border-color) pt-3">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-(--text-secondary)">
                      <Users size={15} className="text-(--accent-color)" />
                      <span>{group.members.toLocaleString()} members</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleJoin(group.id)}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                        group.joined
                          ? "border border-(--border-color) bg-(--bg-secondary) text-(--text-primary) hover:opacity-80"
                          : "bg-(--accent-color) text-white shadow-xs hover:opacity-90"
                      }`}
                    >
                      {group.joined ? (
                        <>
                          <Check size={14} className="text-(--accent-color)" />
                          Joined
                        </>
                      ) : (
                        <>
                          <Plus size={14} />
                          Join Group
                        </>
                      )}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-(--border-color) bg-(--card-bg) px-6 py-16 text-center">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-(--bg-secondary) text-(--accent-color)">
                <GraduationCap size={24} />
              </div>
              <h3 className="mt-4 text-base font-bold text-(--text-primary)">
                No matching study groups
              </h3>
              <p className="mt-1 max-w-sm text-xs leading-relaxed text-(--text-secondary)">
                Nothing matched your current filter. Try clearing your search or
                start a new cohort of your own.
              </p>
              <button
                type="button"
                onClick={() => setShowCreate(true)}
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-(--accent-color) px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
              >
                <Plus size={15} />
                Create Study Group
              </button>
            </div>
          )}
        </section>
      </div>

      <CreateGroupModal
        open={showCreate}
        onClose={() => setShowCreate(false)}
        onCreateGroup={handleCreateGroup}
      />
    </main>
  );
}