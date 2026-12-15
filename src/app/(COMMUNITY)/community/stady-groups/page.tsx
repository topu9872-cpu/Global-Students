"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Users,
  Plus,
  Search,
  Lock,
  Globe,
  BookOpen,
  X,
  GraduationCap,
  Code2,
  Atom,
  Languages,
  Palette,
  Cpu,
  Check,
  Sparkles,
  Upload,
} from "lucide-react";

type StudyGroup = {
  id: number;
  name: string;
  description: string;
  category: string;
  members: number;
  visibility: "Public" | "Private";
  image: string;
  joined: boolean;
  owner: string;
  weeklyGoal?: string;
};

const initialGroups: StudyGroup[] = [
  {
    id: 1,
    name: "Frontend Developers",
    description:
      "Learn React, Next.js and modern frontend development together.",
    category: "Programming",
    members: 248,
    visibility: "Public",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=700",
    joined: true,
    owner: "Sarah Ahmed",
    weeklyGoal: "Ship 1 UI component & review PRs",
  },
  {
    id: 2,
    name: "IELTS Preparation",
    description: "Practice English speaking, writing, listening and reading.",
    category: "Language",
    members: 186,
    visibility: "Public",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=700",
    joined: false,
    owner: "David Kim",
    weeklyGoal: "2 Task 2 essays + daily speaking prompt",
  },
  {
    id: 3,
    name: "Data Science Learners",
    description:
      "Explore Python, statistics, machine learning and data analysis.",
    category: "Technology",
    members: 124,
    visibility: "Public",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700",
    joined: false,
    owner: "Alex Morgan",
    weeklyGoal: "Clean 1 dataset & visualize key trends",
  },
  {
    id: 4,
    name: "University Exam Prep",
    description: "Prepare for upcoming university admission examinations.",
    category: "Education",
    members: 320,
    visibility: "Private",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=700",
    joined: true,
    owner: "Nusrat Jahan",
    weeklyGoal: "Timed mock test + error log review",
  },
  {
    id: 5,
    name: "UI/UX Design Community",
    description: "Share designs, get feedback and improve your design skills.",
    category: "Design",
    members: 92,
    visibility: "Public",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=700",
    joined: false,
    owner: "Michael Lee",
    weeklyGoal: "Redesign 1 screen & critique 2 peers",
  },
  {
    id: 6,
    name: "Physics Study Circle",
    description: "Discuss physics concepts and solve problems together.",
    category: "Science",
    members: 76,
    visibility: "Public",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=700",
    joined: false,
    owner: "Emma Wilson",
    weeklyGoal: "Solve 15 problem-set derivations",
  },
];

const categories = [
  "All",
  "Programming",
  "Technology",
  "Education",
  "Language",
  "Design",
  "Science",
] as const;

export default function StudyGroupsPage() {
  const [groups, setGroups] = useState<StudyGroup[]>(initialGroups);
  const [activeTab, setActiveTab] = useState<
    "Discover" | "My Groups" | "Created"
  >("Discover");
  const [category, setCategory] = useState<string>("All");
  const [search, setSearch] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<StudyGroup | null>(null);

  const [form, setForm] = useState({
    name: "",
    description: "",
    category: "",
    visibility: "Public" as "Public" | "Private",
    image: "",
    weeklyGoal: "",
  });

  useEffect(() => {
    if (!showCreate && !selectedGroup) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowCreate(false);
        setSelectedGroup(null);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [showCreate, selectedGroup]);

  const filteredGroups = useMemo(() => {
    return groups.filter((group) => {
      const matchesTab =
        activeTab === "Discover" ||
        (activeTab === "My Groups" && group.joined) ||
        (activeTab === "Created" && group.owner === "You");

      const matchesCategory =
        category === "All" ||
        group.category.toLowerCase() === category.toLowerCase();

      const matchesSearch =
        `${group.name} ${group.description} ${group.category} ${group.owner}`
          .toLowerCase()
          .includes(search.toLowerCase());

      return matchesTab && matchesCategory && matchesSearch;
    });
  }, [groups, activeTab, category, search]);

  const handleCoverFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setForm((prev) => ({ ...prev, image: objectUrl }));
  };

  const createGroup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.description.trim()) return;

    const newGroup: StudyGroup = {
      id: Date.now(),
      name: form.name.trim(),
      description: form.description.trim(),
      category: form.category.trim() || "General",
      members: 1,
      visibility: form.visibility,
      image:
        form.image.trim() ||
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700",
      joined: true,
      owner: "You",
      weeklyGoal: form.weeklyGoal.trim() || "Weekly peer check-in & notes",
    };

    setGroups((current) => [newGroup, ...current]);
    setActiveTab("Created");
    setCategory("All");
    setSearch("");
    setShowCreate(false);
    setForm({
      name: "",
      description: "",
      category: "",
      visibility: "Public",
      image: "",
      weeklyGoal: "",
    });
  };

  const toggleJoin = (id: number) => {
    setGroups((current) =>
      current.map((group) => {
        if (group.id !== id) return group;
        const nextJoined = !group.joined;
        const updated: StudyGroup = {
          ...group,
          joined: nextJoined,
          members: Math.max(0, group.members + (nextJoined ? 1 : -1)),
        };
        setSelectedGroup((curr) => (curr?.id === id ? updated : curr));
        return updated;
      }),
    );
  };

  const totalMembers = useMemo(
    () => groups.reduce((acc, g) => acc + g.members, 0),
    [groups],
  );

  return (
    <main className="mx-auto w-full max-w-375 space-y-6 px-4 pb-10">
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-(--text-primary)">
            Study Groups
          </h1>
          <p className="mt-1 text-sm text-(--text-secondary)">
            Join focused cohorts, track weekly goals, and learn with peers.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowCreate(true)}
          className="flex items-center gap-2 rounded-xl bg-(--accent-color) px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-opacity hover:opacity-90"
        >
          <Plus size={18} />
          Create Group
        </button>
      </header>

      {/* Summary Stats */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-(--border-color) bg-(--card-bg) p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-(--text-secondary)">
              Total Groups
            </span>
            <Users size={18} className="text-(--accent-color)" />
          </div>
          <p className="mt-2 text-2xl font-bold text-(--text-primary)">
            {groups.length}
          </p>
        </div>

        <div className="rounded-2xl border border-(--border-color) bg-(--card-bg) p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-(--text-secondary)">
              My Groups
            </span>
            <BookOpen size={18} className="text-(--accent-color)" />
          </div>
          <p className="mt-2 text-2xl font-bold text-(--text-primary)">
            {groups.filter((g) => g.joined).length}
          </p>
        </div>

        <div className="rounded-2xl border border-(--border-color) bg-(--card-bg) p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-(--text-secondary)">
              Created by Me
            </span>
            <GraduationCap size={18} className="text-(--accent-color)" />
          </div>
          <p className="mt-2 text-2xl font-bold text-(--text-primary)">
            {groups.filter((g) => g.owner === "You").length}
          </p>
        </div>

        <div className="rounded-2xl border border-(--border-color) bg-(--card-bg) p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-(--text-secondary)">
              Active Learners
            </span>
            <Sparkles size={18} className="text-(--accent-color)" />
          </div>
          <p className="mt-2 text-2xl font-bold text-(--text-primary)">
            {totalMembers.toLocaleString()}
          </p>
        </div>
      </section>

      {/* Tabs, Search & Categories */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-1 rounded-xl bg-(--bg-secondary) p-1">
            {(["Discover", "My Groups", "Created"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  activeTab === tab
                    ? "bg-(--card-bg) text-(--text-primary) shadow-xs"
                    : "text-(--text-secondary) hover:text-(--text-primary)"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex h-10 w-full items-center gap-2 rounded-xl border border-(--border-color) bg-(--card-bg) px-3 sm:max-w-xs">
            <Search size={17} className="text-(--text-secondary)" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search groups or topics..."
              className="w-full bg-transparent text-sm text-(--text-primary) outline-none placeholder:text-(--text-secondary)"
            />
          </div>
        </div>
      </section>

      {/* Groups Grid */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-(--text-primary)">
            {activeTab === "Discover"
              ? "Explore Groups"
              : activeTab === "My Groups"
                ? "My Study Groups"
                : "Groups Created by Me"}
          </h2>
          <span className="text-xs text-(--text-secondary)">
            {filteredGroups.length}{" "}
            {filteredGroups.length === 1 ? "group" : "groups"}
          </span>
        </div>

        {filteredGroups.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredGroups.map((group) => (
              <article
                key={group.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-(--border-color) bg-(--card-bg) transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <div
                    onClick={() => setSelectedGroup(group)}
                    className="relative h-36 cursor-pointer overflow-hidden bg-(--bg-secondary)"
                  >
                    <img
                      src={group.image}
                      alt={group.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-xs">
                      {group.visibility === "Private" ? (
                        <Lock size={12} />
                      ) : (
                        <Globe size={12} />
                      )}
                      {group.visibility}
                    </span>
                  </div>

                  <div className="p-4 pb-2">
                    <button
                      type="button"
                      onClick={() => setSelectedGroup(group)}
                      className="mt-2.5 block text-left"
                    >
                      <h3 className="line-clamp-1 font-semibold text-(--text-primary) hover:underline">
                        {group.name}
                      </h3>
                    </button>

                    <p className="mt-1 line-clamp-2 text-xs leading-5 text-(--text-secondary)">
                      {group.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-(--border-color) px-4 py-3">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-(--text-secondary)">
                    <Users size={15} />
                    <span>{group.members.toLocaleString()}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setSelectedGroup(group)}
                      className="rounded-lg border border-(--border-color) px-2.5 py-1.5 text-xs font-medium text-(--text-secondary) transition-colors hover:bg-(--bg-secondary) hover:text-(--text-primary)"
                    >
                      Details
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleJoin(group.id)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                        group.joined
                          ? "bg-(--bg-secondary) text-(--text-primary) hover:opacity-80"
                          : "bg-(--accent-color) text-white hover:opacity-90"
                      }`}
                    >
                      {group.joined ? "Joined" : "Join"}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-(--border-color) bg-(--card-bg) py-16 text-center">
            <Users size={32} className="mx-auto text-(--text-secondary)" />
            <h3 className="mt-3 font-semibold text-(--text-primary)">
              No groups found
            </h3>
            <p className="mt-1 text-sm text-(--text-secondary)">
              Try another category, clear your search, or create a new group.
            </p>
          </div>
        )}
      </section>

      {/* Group Details Modal */}
      {selectedGroup && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={() => setSelectedGroup(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedGroup.name}
        >
          <div
            className="w-full max-w-md overflow-hidden rounded-2xl border border-(--border-color) bg-(--card-bg) shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-44 bg-(--bg-secondary)">
              <img
                src={selectedGroup.image}
                alt={selectedGroup.name}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedGroup(null)}
                aria-label="Close modal"
                className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Group Modal */}
      {showCreate && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4 backdrop-blur-xs"
          onClick={() => setShowCreate(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Create Study Group"
        >
          <form
            onSubmit={createGroup}
            onClick={(e) => e.stopPropagation()}
            className="my-auto w-full max-w-lg space-y-4 rounded-2xl border border-(--border-color) bg-(--card-bg) p-5 shadow-xl sm:p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-(--text-primary)">
                  Create Study Group
                </h2>
                <p className="mt-1 text-xs text-(--text-secondary)">
                  Build a focused learning space for your cohort.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowCreate(false)}
                aria-label="Close create group modal"
                className="rounded-lg p-2 text-(--text-secondary) hover:bg-(--bg-secondary)"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-(--text-primary)">
                Group Name *
              </label>
              <input
                required
                maxLength={60}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Next.js & TypeScript Builders"
                className="h-11 w-full rounded-xl border border-(--border-color) bg-(--bg-primary) px-3 text-sm text-(--text-primary) outline-none focus:border-(--accent-color)"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-(--text-primary)">
                Description *
              </label>
              <textarea
                required
                maxLength={250}
                rows={3}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="What will members practice or build together?"
                className="w-full resize-none rounded-xl border border-(--border-color) bg-(--bg-primary) p-3 text-sm text-(--text-primary) outline-none focus:border-(--accent-color)"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-(--text-primary)">
                  Category
                </label>
                <input
                  type="text"
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                  placeholder="e.g. Backend, AI, Math"
                  className="h-11 w-full rounded-xl border border-(--border-color) bg-(--bg-primary) px-3 text-sm text-(--text-primary) outline-none focus:border-(--accent-color)"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-(--text-primary)">
                  Group Visibility
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {(["Public", "Private"] as const).map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setForm({ ...form, visibility: item })}
                      className={`flex items-center gap-2 rounded-xl border p-3 text-sm transition-colors ${
                        form.visibility === item
                          ? "border-(--accent-color) bg-(--bg-secondary) font-medium text-(--text-primary)"
                          : "border-(--border-color) text-(--text-secondary)"
                      }`}
                    >
                      {item === "Public" ? (
                        <Globe size={17} />
                      ) : (
                        <Lock size={17} />
                      )}
                      {item}
                      {form.visibility === item && (
                        <Check
                          size={15}
                          className="ml-auto text-(--accent-color)"
                        />
                      )}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-(--text-secondary)">
                  {form.visibility === "Public"
                    ? "Anyone can join."
                    : "Invite-only access."}
                </p>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-(--text-primary)">
                Cover Image (upload or paste URL)
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  placeholder="https://... or upload an image"
                  className="h-11 flex-1 rounded-xl border border-(--border-color) bg-(--bg-primary) px-3 text-sm text-(--text-primary) outline-none focus:border-(--accent-color)"
                />
                <label className="inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-xl border border-(--border-color) bg-(--bg-secondary) px-3.5 text-xs font-medium text-(--text-primary) hover:opacity-90">
                  <Upload size={15} />
                  <span>Upload</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleCoverFileChange}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            <div className="flex justify-end gap-2 border-t border-(--border-color) pt-4">
              <button
                type="button"
                onClick={() => setShowCreate(false)}
                className="rounded-xl border border-(--border-color) px-4 py-2.5 text-sm font-medium text-(--text-secondary)"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-(--accent-color) px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
              >
                Create Group
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}
