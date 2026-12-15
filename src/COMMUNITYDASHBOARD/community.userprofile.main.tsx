"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  Check,
  Flag,
  MapPin,
  MessageCircle,
  MoreHorizontal,
  Pencil,
  Share2,
  UserPlus,
} from "lucide-react";
import {
  INITIAL_PROFILE,
  SAMPLE_POSTS,
  SAMPLE_QUESTIONS,
  Tab,
  UserProfile,
  VALID_TABS,
} from "./Types/community.profile";
import { ProfileTabsPanel } from "./community.userprofile.TabsPanel";
import { ReportProfileModal } from "./community.profile.ReportModal";

export const ProfileContent = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const tabParam = searchParams.get("tab") as Tab | null;
  const activeTab: Tab =
    tabParam && VALID_TABS.includes(tabParam) ? tabParam : "posts";

  const [profile] = useState<UserProfile>(INITIAL_PROFILE);
  const [followed, setFollowed] = useState(false);
  const [likes, setLikes] = useState<number[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const menuRef = useRef<HTMLDivElement>(null);

  const handleTabChange = (newTab: Tab) => {
    const params = new URLSearchParams(searchParams.toString());
    if (newTab === "posts") {
      params.delete("tab");
    } else {
      params.set("tab", newTab);
    }
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setReportOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleShareProfile = async () => {
    setMenuOpen(false);
    const shareUrl = window.location.href;
    const shareData = {
      title: `${profile.name} (@${profile.username})`,
      text: `Check out ${profile.name}'s profile on Community`,
      url: shareUrl,
    };

    if (
      typeof navigator !== "undefined" &&
      typeof navigator.share === "function"
    ) {
      try {
        await navigator.share(shareData);
        showToast("Shared successfully");
        return;
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast("Profile link copied");
    } catch {
      showToast("Could not copy link");
    }
  };

  const handleReportSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 250));
    setReportOpen(false);
    showToast(`Reported @${profile.username}`);
  };

  const toggleLike = (id: number) =>
    setLikes((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );

  const initials =
    profile.name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((s) => s[0]?.toUpperCase())
      .join("") || "MH";

  const isOwnProfile = SAMPLE_POSTS[0].id === profile.id;

  return (
    <main className="min-h-screen bg-(--bg-primary) text-(--text-primary)">
      <div className="mx-auto max-w-3xl px-4 py-6">
        <div className="mb-4 flex items-center justify-between">
          <Link
            href="/community"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-(--text-secondary) transition hover:text-(--text-primary)"
          >
            <ArrowLeft size={16} />
            Community
          </Link>

          {toastMessage && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#17464C]/12 px-3 py-1 text-xs font-semibold text-[#17464C]">
              <Check size={13} />
              {toastMessage}
            </span>
          )}
        </div>

        <section className="overflow-hidden rounded-3xl border border-(--border-color) bg-(--card-bg) shadow-xs">
          <div className="h-32 bg-[linear-gradient(120deg,#0F2C30,#17464C_55%,#2C7A82)]" />

          <div className="px-6 pb-6">
            <div className="-mt-11 flex flex-wrap items-end justify-between gap-3">
              <div className="flex h-22 w-22 items-center justify-center rounded-2xl border-4 border-(--card-bg) bg-[#17464C] text-2xl font-bold text-white shadow-md">
                {initials}
              </div>

              <div className="flex items-center gap-2 pt-10 sm:pt-12">
                {isOwnProfile ? (
                  <Link
                    href="/profile/edit"
                    className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-(--border-color) bg-(--bg-secondary)/60 px-3.5 text-sm font-semibold transition hover:bg-(--bg-secondary)"
                  >
                    <Pencil size={14} />
                    Edit Profile
                  </Link>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => setFollowed((f) => !f)}
                      className={`inline-flex h-9 items-center gap-1.5 rounded-xl px-4 text-sm font-semibold transition ${
                        followed
                          ? "border border-(--border-color) bg-(--bg-secondary) text-(--text-primary)"
                          : "bg-[#17464C] text-white hover:bg-[#11353A]"
                      }`}
                    >
                      {followed ? <Check size={15} /> : <UserPlus size={15} />}
                      {followed ? "Following" : "Follow"}
                    </button>

                    <Link
                      href={`/community/messages/${profile.id}`}
                      className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-(--border-color) px-3.5 text-sm font-semibold transition hover:bg-(--bg-secondary)"
                    >
                      <MessageCircle size={15} />
                      Message
                    </Link>
                  </>
                )}

                <div className="relative" ref={menuRef}>
                  <button
                    type="button"
                    onClick={() => setMenuOpen((prev) => !prev)}
                    aria-label="More options"
                    aria-expanded={menuOpen}
                    aria-haspopup="menu"
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-(--border-color) transition hover:bg-(--bg-secondary)"
                  >
                    <MoreHorizontal size={18} />
                  </button>

                  {menuOpen && (
                    <div
                      role="menu"
                      className="absolute right-0 top-11 z-50 w-52 overflow-hidden rounded-xl border border-(--border-color) bg-(--card-bg) p-1.5 shadow-lg"
                    >
                      <button
                        type="button"
                        role="menuitem"
                        onClick={handleShareProfile}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm text-(--text-primary) transition hover:bg-(--bg-secondary)"
                      >
                        <Share2 size={16} className="text-(--text-secondary)" />
                        Share Profile
                      </button>

                      {!isOwnProfile && (
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setMenuOpen(false);
                            setReportOpen(true);
                          }}
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm text-rose-600 transition hover:bg-rose-500/10"
                        >
                          <Flag size={16} />
                          Report Profile
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-3">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-bold tracking-tight">
                  {profile.name}
                </h1>
                <span className="rounded-full bg-[#17464C]/12 px-2.5 py-0.5 text-xs font-semibold text-[#17464C]">
                  {profile.role}
                </span>
              </div>
              <p className="text-xs text-(--text-secondary)">
                @{profile.username}
              </p>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-(--text-secondary)">
              {profile.bio}
            </p>

            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-(--text-secondary)">
              <span className="inline-flex items-center gap-1">
                <MapPin size={13} />
                {profile.location}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar size={13} />
                Joined {profile.joined}
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-6 border-t border-(--border-color) pt-4 text-sm">
              <button
                type="button"
                onClick={() => handleTabChange("posts")}
                className="transition hover:opacity-80"
              >
                <strong className="tabular-nums">{SAMPLE_POSTS.length}</strong>{" "}
                <span className="text-xs text-(--text-secondary)">Posts</span>
              </button>
              <button
                type="button"
                onClick={() => handleTabChange("questions")}
                className="transition hover:opacity-80"
              >
                <strong className="tabular-nums">
                  {SAMPLE_QUESTIONS.length}
                </strong>{" "}
                <span className="text-xs text-(--text-secondary)">
                  Questions
                </span>
              </button>
              <span>
                <strong className="tabular-nums">
                  {profile.followers + (followed ? 1 : 0)}
                </strong>{" "}
                <span className="text-xs text-(--text-secondary)">
                  Followers
                </span>
              </span>
              <span>
                <strong className="tabular-nums">{profile.following}</strong>{" "}
                <span className="text-xs text-(--text-secondary)">
                  Following
                </span>
              </span>
            </div>
          </div>
        </section>

        <div
          role="tablist"
          className="mt-4 inline-flex rounded-xl border border-(--border-color) bg-(--card-bg) p-1"
        >
          {VALID_TABS.map((item) => (
            <button
              key={item}
              role="tab"
              aria-selected={activeTab === item}
              type="button"
              onClick={() => handleTabChange(item)}
              className={`rounded-lg px-4 py-1.5 text-xs font-semibold capitalize transition ${
                activeTab === item
                  ? "bg-[#17464C] text-white shadow-xs"
                  : "text-(--text-secondary) hover:text-(--text-primary)"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <ProfileTabsPanel
          activeTab={activeTab}
          profile={profile}
          posts={SAMPLE_POSTS}
          questions={SAMPLE_QUESTIONS}
          likedPostIds={likes}
          onToggleLike={toggleLike}
        />
      </div>

      <ReportProfileModal
        open={reportOpen}
        username={profile.username}
        onClose={() => setReportOpen(false)}
        onSubmit={handleReportSubmit}
      />
    </main>
  );
};

export const UserProfilePage = () => (
  <Suspense
    fallback={
      <div className="flex min-h-screen items-center justify-center bg-(--bg-primary) text-sm text-(--text-secondary)">
        Loading profile...
      </div>
    }
  >
    <ProfileContent />
  </Suspense>
);

export default UserProfilePage;
