"use client";

import {
  BookOpen,
  Calendar,
  Globe,
  GraduationCap,
  Heart,
  MapPin,
  MessageCircle,
  User,
} from "lucide-react";
import {
  ProfilePost,
  ProfileQuestion,
  Tab,
  UserProfile,
} from "./Types/community.profile";

interface ProfileTabsPanelProps {
  activeTab: Tab;
  profile: UserProfile;
  posts: ProfilePost[];
  questions: ProfileQuestion[];
  likedPostIds: number[];
  onToggleLike: (postId: number) => void;
}

export function ProfileTabsPanel({
  activeTab,
  profile,
  posts,
  questions,
  likedPostIds,
  onToggleLike,
}: ProfileTabsPanelProps) {
  const formattedWebsiteUrl = profile.website.startsWith("http")
    ? profile.website
    : `https://${profile.website}`;

  return (
    <section className="mt-3 overflow-hidden rounded-2xl border border-(--border-color) bg-(--card-bg)">
      {activeTab === "posts" && (
        <div className="divide-y divide-(--border-color)">
          {posts.length === 0 ? (
            <p className="p-8 text-center text-sm text-(--text-secondary)">
              No posts published yet.
            </p>
          ) : (
            posts.map((post) => {
              const isLiked = likedPostIds.includes(post.id);
              return (
                <article key={post.id} className="p-5">
                  <div className="flex items-center justify-between text-xs text-(--text-secondary)">
                    <span className="font-semibold text-(--text-primary)">
                      {profile.name}
                    </span>
                    <span>{post.date}</span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed">{post.content}</p>
                  <div className="mt-3.5 flex items-center gap-4 text-xs text-(--text-secondary)">
                    <button
                      type="button"
                      onClick={() => onToggleLike(post.id)}
                      className={`inline-flex items-center gap-1 font-medium transition ${
                        isLiked ? "text-rose-600" : "hover:text-(--text-primary)"
                      }`}
                    >
                      <Heart size={14} className={isLiked ? "fill-current" : ""} />
                      {post.likes + (isLiked ? 1 : 0)}
                    </button>
                    <span className="inline-flex items-center gap-1">
                      <MessageCircle size={14} />
                      {post.comments}
                    </span>
                  </div>
                </article>
              );
            })
          )}
        </div>
      )}

      {activeTab === "questions" && (
        <div className="divide-y divide-(--border-color)">
          {questions.length === 0 ? (
            <p className="p-8 text-center text-sm text-(--text-secondary)">
              No questions asked yet.
            </p>
          ) : (
            questions.map((q) => (
              <article key={q.id} className="p-5">
                <h2 className="text-sm font-semibold">{q.title}</h2>
                <div className="mt-2 flex items-center gap-3 text-xs text-(--text-secondary)">
                  <span className="rounded-md bg-(--bg-secondary) px-2 py-0.5 font-medium">
                    {q.tag}
                  </span>
                  <span>{q.answers} answers</span>
                  <span>{q.date}</span>
                </div>
              </article>
            ))
          )}
        </div>
      )}

      {activeTab === "about" && (
        <div className="space-y-5 p-5">
          <section className="space-y-2">
            <h3 className="text-sm font-bold text-(--text-primary)">About Me</h3>
            <p className="text-sm leading-7 text-(--text-secondary)">
              {profile.bio || "No introduction added yet."}
            </p>
          </section>

          <div className="h-px bg-(--border-color)" />

          <section className="space-y-3">
            <h3 className="text-sm font-bold text-(--text-primary)">Education</h3>
            <div className="flex items-start gap-3 rounded-xl border border-(--border-color) p-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#17464C]/10 text-[#17464C]">
                <GraduationCap size={20} />
              </div>

              {profile.education ? (
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-(--text-primary)">
                    {profile.education.institution}
                  </p>
                  <p className="mt-0.5 text-xs text-(--text-secondary)">
                    {profile.education.degree} &bull; {profile.education.field}
                  </p>
                </div>
              ) : (
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-(--text-primary)">
                    {profile.role || "Student"}
                  </p>
                  <p className="mt-1 text-xs text-(--text-secondary)">
                    Education details not added yet.
                  </p>
                </div>
              )}
            </div>
          </section>

          <div className="h-px bg-(--border-color)" />

          <section className="space-y-3">
            <h3 className="text-sm font-bold text-(--text-primary)">
              Personal Information
            </h3>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-xl bg-(--bg-secondary) p-3">
                <MapPin
                  size={17}
                  className="mt-0.5 shrink-0 text-(--text-secondary)"
                />
                <div>
                  <p className="text-xs text-(--text-secondary)">Location</p>
                  <p className="mt-1 text-sm font-medium text-(--text-primary)">
                    {profile.location || "Not specified"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl bg-(--bg-secondary) p-3">
                <Calendar
                  size={17}
                  className="mt-0.5 shrink-0 text-(--text-secondary)"
                />
                <div>
                  <p className="text-xs text-(--text-secondary)">Joined</p>
                  <p className="mt-1 text-sm font-medium text-(--text-primary)">
                    {profile.joined}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl bg-(--bg-secondary) p-3">
                <Globe
                  size={17}
                  className="mt-0.5 shrink-0 text-(--text-secondary)"
                />
                <div className="min-w-0">
                  <p className="text-xs text-(--text-secondary)">Website</p>
                  {profile.website ? (
                    <a
                      href={formattedWebsiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block truncate text-sm font-medium text-[#17464C] hover:underline"
                    >
                      {profile.website}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-(--text-primary)">
                      Not added
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl bg-(--bg-secondary) p-3">
                <User
                  size={17}
                  className="mt-0.5 shrink-0 text-(--text-secondary)"
                />
                <div>
                  <p className="text-xs text-(--text-secondary)">Role</p>
                  <p className="mt-1 text-sm font-medium text-(--text-primary)">
                    {profile.role || "Not specified"}
                  </p>
                </div>
              </div>
            </div>
          </section>

          <div className="h-px bg-(--border-color)" />

          <section className="space-y-3">
            <h3 className="text-sm font-bold text-(--text-primary)">
              Interests & Topics
            </h3>

            <div className="flex flex-wrap gap-2">
              {profile.interests?.length ? (
                profile.interests.map((interest) => (
                  <span
                    key={interest}
                    className="inline-flex items-center gap-1.5 rounded-full border border-(--border-color) bg-(--bg-secondary)/50 px-3 py-1.5 text-xs font-medium text-(--text-secondary)"
                  >
                    <BookOpen size={12} className="text-[#17464C]" />
                    {interest}
                  </span>
                ))
              ) : (
                <p className="text-xs text-(--text-secondary)">
                  No interests added yet.
                </p>
              )}
            </div>
          </section>
        </div>
      )}
    </section>
  );
}