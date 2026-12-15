"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  UserPlus,
  UserCheck,
  X,
  Users,
  UserRoundCheck,
  Clock3,
  Check,
  RotateCcw,
  Search,
} from "lucide-react";

type Person = {
  id: number;
  name: string;
  username: string;
  role: string;
  avatar: string;
};

type FollowedUser = {
  id: string;
  name: string;
  role: string;
  avatar: string;
};

type ConnectionRequest = {
  id: number;
  name: string;
  role: string;
  avatar: string;
};

type TabKey = "suggestions" | "following" | "requests";

const TABS: { key: TabKey; label: string }[] = [
  { key: "suggestions", label: "Suggestions" },
  { key: "following", label: "People You Follow" },
  { key: "requests", label: "Requests" },
];

const INITIAL_PEOPLE: Person[] = [
  {
    id: 1,
    name: "Sarah Ahmed",
    username: "@sarahahmed",
    role: "Frontend Developer",
    avatar: "https://i.pravatar.cc/150?img=47",
  },
  {
    id: 2,
    name: "David Kim",
    username: "@davidkim",
    role: "Computer Science Student",
    avatar: "https://i.pravatar.cc/150?img=12",
  },
  {
    id: 3,
    name: "Emma Wilson",
    username: "@emmawilson",
    role: "UI/UX Designer",
    avatar: "https://i.pravatar.cc/150?img=44",
  },
  {
    id: 4,
    name: "Alex Morgan",
    username: "@alexmorgan",
    role: "Data Science Learner",
    avatar: "https://i.pravatar.cc/150?img=33",
  },
  {
    id: 5,
    name: "Nusrat Jahan",
    username: "@nusratjahan",
    role: "University Student",
    avatar: "https://i.pravatar.cc/150?img=49",
  },
  {
    id: 6,
    name: "Michael Lee",
    username: "@michaellee",
    role: "Full Stack Developer",
    avatar: "https://i.pravatar.cc/150?img=13",
  },
];

const INITIAL_FOLLOWED: FollowedUser[] = [
  {
    id: "f-1",
    name: "Olivia Brown",
    role: "Medical Student",
    avatar: "https://i.pravatar.cc/100?img=45",
  },
  {
    id: "f-2",
    name: "James Wilson",
    role: "Software Engineer",
    avatar: "https://i.pravatar.cc/100?img=60",
  },
  {
    id: "f-3",
    name: "Sophia Martin",
    role: "Graphic Designer",
    avatar: "https://i.pravatar.cc/100?img=32",
  },
];

const INITIAL_REQUESTS: ConnectionRequest[] = [
  {
    id: 101,
    name: "Rafiul Karim",
    role: "Backend Engineer",
    avatar: "https://i.pravatar.cc/100?img=11",
  },
  {
    id: 102,
    name: "Anika Tabassum",
    role: "Product Design Student",
    avatar: "https://i.pravatar.cc/100?img=23",
  },
];

const parseTab = (v: string | null): TabKey =>
  v === "following" || v === "requests" ? v : "suggestions";

export default function PeopleToFollow() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [activeTab, setActiveTab] = useState<TabKey>(() =>
    parseTab(searchParams.get("tab")),
  );
  const [search, setSearch] = useState<string>(
    () => searchParams.get("q") ?? "",
  );
  const [searchFocused, setSearchFocused] = useState(false);
  const [people, setPeople] = useState<Person[]>(INITIAL_PEOPLE);
  const [followedIds, setFollowedIds] = useState<number[]>([]);
  const [following, setFollowing] = useState<FollowedUser[]>(INITIAL_FOLLOWED);
  const [followersCount, setFollowersCount] = useState(128);
  const [requests, setRequests] =
    useState<ConnectionRequest[]>(INITIAL_REQUESTS);

  useEffect(() => {
    const urlTab = parseTab(searchParams.get("tab"));
    const urlQuery = searchParams.get("q") ?? "";
    setActiveTab((prev) => (prev === urlTab ? prev : urlTab));
    setSearch((prev) => (prev === urlQuery ? prev : urlQuery));
  }, [searchParams]);

  const updateUrl = (nextTab: TabKey, nextSearch: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("tab", nextTab);
    if (nextSearch.trim()) {
      params.set("q", nextSearch);
    } else {
      params.delete("q");
    }
    const qs = params.toString();
    const nextUrl = qs ? `${pathname}?${qs}` : pathname;
    router.replace(nextUrl, { scroll: false });
    if (typeof window !== "undefined")
      window.history.replaceState(null, "", nextUrl);
  };

  const handleTabChange = (tab: TabKey) => {
    setActiveTab(tab);
    updateUrl(tab, search);
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    updateUrl(activeTab, value);
  };

  const query = search.trim().toLowerCase();

  const searchSuggestions = query
    ? people.filter((p) => p.name.toLowerCase().includes(query)).slice(0, 5)
    : [];

  const filteredPeople = people.filter(
    (p) => !query || p.name.toLowerCase().includes(query),
  );
  const filteredFollowing = following.filter(
    (p) => !query || p.name.toLowerCase().includes(query),
  );
  const filteredRequests = requests.filter(
    (r) => !query || r.name.toLowerCase().includes(query),
  );

  const tabCounts: Record<TabKey, number> = {
    suggestions: people.length,
    following: following.length,
    requests: requests.length,
  };

  const addToFollowing = (user: FollowedUser) => {
    setFollowing((prev) =>
      prev.some((item) => item.id === user.id) ? prev : [user, ...prev],
    );
  };

  const followPerson = (id: number) => {
    const target = people.find((p) => p.id === id);
    if (!target) return;
    const isFollowing = followedIds.includes(id);
    setFollowedIds((prev) =>
      isFollowing ? prev.filter((x) => x !== id) : [...prev, id],
    );
    if (isFollowing) {
      setFollowing((prev) =>
        prev.filter((item) => item.id !== `suggested-${target.id}`),
      );
    } else {
      addToFollowing({
        id: `suggested-${target.id}`,
        name: target.name,
        role: target.role,
        avatar: target.avatar,
      });
    }
  };

  const unfollowFromList = (id: string) => {
    setFollowing((prev) => prev.filter((item) => item.id !== id));
    if (id.startsWith("suggested-")) {
      const personId = Number(id.replace("suggested-", ""));
      setFollowedIds((prev) => prev.filter((x) => x !== personId));
    }
  };

  const removePerson = (id: number) => {
    setPeople((prev) => prev.filter((p) => p.id !== id));
    setFollowedIds((prev) => prev.filter((x) => x !== id));
  };

  const acceptRequest = (req: ConnectionRequest) => {
    setRequests((prev) => prev.filter((item) => item.id !== req.id));
    setFollowersCount((c) => c + 1);
    addToFollowing({
      id: `req-${req.id}`,
      name: req.name,
      role: req.role,
      avatar: req.avatar,
    });
  };

  const declineRequest = (id: number) => {
    setRequests((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <main className="mx-auto w-full max-w-375 space-y-5 px-3 py-4 sm:space-y-6 sm:px-6 sm:py-6 pb-12">
      {/* Header */}
      <header className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-(--text-primary) sm:text-2xl">
            People
          </h1>
          <p className="mt-1 text-xs text-(--text-secondary) sm:text-sm">
            Discover people and build meaningful connections.
          </p>
        </div>

        {activeTab === "suggestions" &&
          people.length < INITIAL_PEOPLE.length && (
            <button
              type="button"
              onClick={() => setPeople(INITIAL_PEOPLE)}
              className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-(--border-color) bg-(--card-bg) px-3.5 py-2 text-xs font-semibold text-(--text-primary) transition-colors hover:bg-(--bg-secondary)"
            >
              <RotateCcw size={14} />
              Restore Suggestions
            </button>
          )}
      </header>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_310px]">
        {/* Main Section */}
        <section className="min-w-0">
          {/* Tabs + Search Bar */}
          <div className="mb-4 flex flex-col gap-3 border-b border-(--border-color) pb-3.5 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="People sections"
              className="flex flex-wrap gap-1.5 sm:gap-2"
            >
              {TABS.map(({ key, label }) => {
                const active = activeTab === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleTabChange(key)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors sm:gap-2 sm:px-4 sm:text-sm ${
                      active
                        ? "bg-[#17464C] text-white"
                        : "border border-(--border-color) bg-(--card-bg) text-(--text-secondary) hover:text-(--text-primary)"
                    }`}
                  >
                    <span>{label}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] sm:px-2 sm:text-[11px] ${
                        active
                          ? "bg-white/20 text-white"
                          : "bg-(--bg-secondary) text-(--text-primary)"
                      }`}
                    >
                      {tabCounts[key]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-64">
              <div className="flex h-10 w-full items-center gap-2 rounded-xl border border-(--border-color) bg-(--card-bg) px-3 focus-within:border-[#17464C]">
                <Search
                  size={16}
                  className="shrink-0 text-(--text-secondary)"
                />
                <input
                  value={search}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setTimeout(() => setSearchFocused(false), 150)}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Search by name..."
                  className="h-full min-w-0 flex-1 bg-transparent text-xs text-(--text-primary) outline-none placeholder:text-(--text-secondary) sm:text-sm"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => handleSearchChange("")}
                    aria-label="Clear search"
                    className="text-(--text-secondary) hover:text-(--text-primary)"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              {searchFocused && query && searchSuggestions.length > 0 && (
                <div className="absolute left-0 right-0 top-12 z-30 overflow-hidden rounded-xl border border-(--border-color) bg-(--card-bg) shadow-lg">
                  <div className="border-b border-(--border-color) bg-(--bg-secondary)/60 px-3 py-1.5 text-[11px] font-semibold text-[#17464C]">
                    Suggestions ({searchSuggestions.length})
                  </div>
                  <ul className="divide-y divide-(--border-color)">
                    {searchSuggestions.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onMouseDown={() => {
                            handleSearchChange(item.name);
                            setSearchFocused(false);
                          }}
                          className="flex w-full items-center gap-2.5 px-3 py-2 text-left transition hover:bg-(--bg-secondary)"
                        >
                          <img
                            src={item.avatar}
                            alt={item.name}
                            className="size-7 shrink-0 rounded-full object-cover"
                          />
                          <p className="truncate text-xs font-semibold text-(--text-primary)">
                            {item.name}
                          </p>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Tab 1: Suggestions */}
          {activeTab === "suggestions" &&
            (filteredPeople.length > 0 ? (
              <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-3">
                {filteredPeople.map((person) => {
                  const isFollowing = followedIds.includes(person.id);
                  return (
                    <div
                      key={person.id}
                      className="flex min-w-0 flex-wrap items-center justify-between gap-2.5 border-b border-(--border-color) py-3.5 transition-colors hover:bg-(--bg-secondary)/30 sm:flex-nowrap sm:gap-3 sm:py-4"
                    >
                      <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3">
                        <Image
                          src={person.avatar}
                          alt={person.name}
                          width={44}
                          height={44}
                          unoptimized
                          className="h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-(--border-color) sm:h-11 sm:w-11"
                        />
                        <div className="min-w-0 flex-1">
                          <span className="inline-block rounded bg-(--bg-secondary) px-1.5 py-0.5 text-[10px] font-semibold text-[#17464C]">
                            Suggestions({people.length})
                          </span>
                          <h3 className="mt-1 truncate text-sm font-semibold text-(--text-primary)">
                            {person.name}
                          </h3>
                          <p className="mt-0.5 truncate text-xs text-(--text-secondary)">
                            {person.role}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          onClick={() => followPerson(person.id)}
                          className={`flex h-8 shrink-0 items-center gap-1 rounded-lg px-2.5 text-xs font-semibold transition ${
                            isFollowing
                              ? "border border-(--border-color) bg-(--bg-secondary) text-(--text-primary) hover:bg-(--bg-primary)"
                              : "bg-[#17464C] text-white hover:bg-[#10383D]"
                          }`}
                        >
                          {isFollowing ? (
                            <>
                              <UserCheck size={13} />
                              <span>Following</span>
                            </>
                          ) : (
                            <>
                              <UserPlus size={13} />
                              <span>Follow</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => removePerson(person.id)}
                          aria-label={`Remove ${person.name}`}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-(--text-secondary) transition hover:bg-(--bg-secondary) hover:text-red-500"
                        >
                          <X size={15} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-2xl border border-(--border-color) bg-(--card-bg) py-14 text-center sm:py-16">
                <Users size={30} className="mx-auto text-(--text-secondary)" />
                <p className="mt-3 text-sm text-(--text-secondary)">
                  {query
                    ? "No matching suggestions found."
                    : "No suggestions available."}
                </p>
                {!query && (
                  <button
                    type="button"
                    onClick={() => setPeople(INITIAL_PEOPLE)}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#17464C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#10383D]"
                  >
                    <RotateCcw size={14} />
                    Restore Suggestions
                  </button>
                )}
              </div>
            ))}

          {/* Tab 2: People You Follow */}
          {activeTab === "following" &&
            (filteredFollowing.length > 0 ? (
              <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-3">
                {filteredFollowing.map((person) => (
                  <div
                    key={person.id}
                    className="flex min-w-0 items-center gap-2.5 border-b border-(--border-color) py-3.5 sm:gap-3 sm:py-4"
                  >
                    <Image
                      src={person.avatar}
                      alt={person.name}
                      width={44}
                      height={44}
                      unoptimized
                      className="h-10 w-10 shrink-0 rounded-full object-cover sm:h-11 sm:w-11"
                    />
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-semibold text-(--text-primary)">
                        {person.name}
                      </h3>
                      <p className="mt-0.5 truncate text-xs text-(--text-secondary)">
                        {person.role}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => unfollowFromList(person.id)}
                      className="flex h-8 shrink-0 items-center gap-1 rounded-lg border border-(--border-color) px-2.5 text-xs font-semibold text-(--text-secondary) transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-500"
                    >
                      Unfollow
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-(--border-color) bg-(--card-bg) py-14 text-center sm:py-16">
                <UserCheck
                  size={30}
                  className="mx-auto text-(--text-secondary)"
                />
                <p className="mt-3 text-sm text-(--text-secondary)">
                  {query
                    ? "No matching followed users found."
                    : "You are not following anyone yet."}
                </p>
              </div>
            ))}

          {/* Tab 3: Connection Requests */}
          {activeTab === "requests" &&
            (filteredRequests.length > 0 ? (
              <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-3">
                {filteredRequests.map((req) => (
                  <div
                    key={req.id}
                    className="flex min-w-0 items-center gap-2.5 border-b border-(--border-color) py-3.5 sm:gap-3 sm:py-4"
                  >
                    <Image
                      src={req.avatar}
                      alt={req.name}
                      width={44}
                      height={44}
                      unoptimized
                      className="h-10 w-10 shrink-0 rounded-full object-cover sm:h-11 sm:w-11"
                    />
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-semibold text-(--text-primary)">
                        {req.name}
                      </h3>
                      <p className="mt-0.5 truncate text-xs text-(--text-secondary)">
                        {req.role}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => acceptRequest(req)}
                        className="flex h-8 items-center gap-1 rounded-lg bg-[#17464C] px-2.5 text-xs font-semibold text-white transition hover:bg-[#10383D]"
                      >
                        <Check size={13} />
                        Accept
                      </button>
                      <button
                        type="button"
                        onClick={() => declineRequest(req.id)}
                        aria-label={`Decline ${req.name}`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-(--border-color) text-(--text-secondary) transition hover:bg-(--bg-secondary) hover:text-red-500"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-(--border-color) bg-(--card-bg) py-14 text-center sm:py-16">
                <Clock3 size={30} className="mx-auto text-(--text-secondary)" />
                <p className="mt-3 text-sm text-(--text-secondary)">
                  {query
                    ? "No matching requests found."
                    : "You don't have any pending requests."}
                </p>
              </div>
            ))}
        </section>

        {/* Right Sidebar */}
        <aside className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-1">
          {/* Your Network Card */}
          <section className="rounded-2xl border border-(--border-color) bg-(--card-bg) p-4 sm:p-5">
            <h3 className="text-sm font-semibold text-(--text-primary)">
              Your Network
            </h3>
            <div className="mt-3.5 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-(--bg-secondary) p-3">
                <UserRoundCheck size={19} className="text-[#17464C]" />
                <p className="mt-2 text-xl font-bold text-(--text-primary)">
                  {following.length}
                </p>
                <p className="text-xs text-(--text-secondary)">Following</p>
              </div>
              <div className="rounded-xl bg-(--bg-secondary) p-3">
                <Users size={19} className="text-[#17464C]" />
                <p className="mt-2 text-xl font-bold text-(--text-primary)">
                  {followersCount}
                </p>
                <p className="text-xs text-(--text-secondary)">Followers</p>
              </div>
            </div>
          </section>

          {/* Connection Requests Card */}
          <section className="rounded-2xl border border-(--border-color) bg-(--card-bg) p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Clock3 size={17} className="text-[#17464C]" />
                <h3 className="text-sm font-semibold text-(--text-primary)">
                  Connection Requests
                </h3>
                {requests.length > 0 && (
                  <span className="rounded-full bg-[#17464C]/12 px-2 py-0.5 text-[11px] font-semibold text-[#17464C]">
                    {requests.length}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => handleTabChange("requests")}
                className="text-xs font-medium text-[#17464C] hover:underline"
              >
                See all
              </button>
            </div>

            {requests.length > 0 ? (
              <div className="mt-3.5 space-y-3">
                {requests.slice(0, 2).map((req) => (
                  <div
                    key={req.id}
                    className="rounded-xl border border-(--border-color) bg-(--bg-secondary)/40 p-3"
                  >
                    <div className="flex items-center gap-2.5">
                      <img
                        src={req.avatar}
                        alt={req.name}
                        className="size-9 shrink-0 rounded-full object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-bold text-(--text-primary)">
                          {req.name}
                        </p>
                        <p className="truncate text-[11px] text-(--text-secondary)">
                          {req.role}
                        </p>
                      </div>
                    </div>
                    <div className="mt-2.5 flex gap-2">
                      <button
                        type="button"
                        onClick={() => acceptRequest(req)}
                        className="inline-flex h-8 flex-1 items-center justify-center gap-1 rounded-lg bg-[#17464C] text-xs font-semibold text-white transition hover:bg-[#10383D]"
                      >
                        <Check size={13} />
                        Accept
                      </button>
                      <button
                        type="button"
                        onClick={() => declineRequest(req.id)}
                        className="inline-flex h-8 flex-1 items-center justify-center gap-1 rounded-lg border border-(--border-color) bg-(--card-bg) text-xs font-semibold text-(--text-secondary) transition hover:text-red-500"
                      >
                        <X size={13} />
                        Decline
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-xs text-(--text-secondary) sm:text-sm">
                You don&apos;t have any pending requests.
              </p>
            )}
          </section>

          {/* People You Follow Card */}
          <section className="rounded-2xl border border-(--border-color) bg-(--card-bg) p-4 sm:col-span-2 sm:p-5 xl:col-span-1">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-(--text-primary)">
                People You Follow
              </h3>
              <button
                type="button"
                onClick={() => handleTabChange("following")}
                className="text-xs font-medium text-[#17464C] hover:underline"
              >
                See all
              </button>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-3 xl:grid-cols-1 xl:gap-4">
              {following.slice(0, 3).map((person) => (
                <div
                  key={person.id}
                  className="flex min-w-0 items-center gap-3"
                >
                  <img
                    src={person.avatar}
                    alt={person.name}
                    className="size-10 shrink-0 rounded-full object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-(--text-primary)">
                      {person.name}
                    </p>
                    <p className="truncate text-xs text-(--text-secondary)">
                      {person.role}
                    </p>
                  </div>
                  <UserCheck size={16} className="shrink-0 text-[#17464C]" />
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </main>
  );
}
