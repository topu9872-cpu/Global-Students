"use client";

import React, { useState } from "react";
import {

  MessageSquare,
  Share2,
  Bookmark,
  MoreHorizontal,
  ArrowBigUp,
  Globe,
  Users,
  Search,
  CheckCircle2,
  ArrowUpRight,
  FileText,
} from "lucide-react";
import { FaHeart } from "react-icons/fa6";
import { FaRegHeart } from "react-icons/fa";

export function DiscussionCard() {
  const [isFollowing, setIsFollowing] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(128);
  const [isSaved, setIsSaved] = useState(true);

  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition-all hover:border-[#17464C]/40 hover:shadow-md">
      <div>
        {/* Author Header */}
        <div className="mb-3 flex items-start justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <img
              src="https://i.pravatar.cc/100?img=12"
              alt="Alex Morgan"
              className="h-9 w-9 shrink-0 rounded-full bg-slate-200 object-cover"
            />
            <div className="min-w-0">
              <h4 className="truncate text-sm font-semibold text-slate-900">
                Alex Morgan
              </h4>
              <p className="truncate text-[11px] text-slate-500">
                Full-Stack Dev · 2h ago
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <button
              onClick={() => setIsFollowing((v) => !v)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                isFollowing
                  ? "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  : "bg-[#17464C] text-white hover:bg-[#11353A]"
              }`}
            >
              {isFollowing ? "Following" : "Follow"}
            </button>
            <button
              aria-label="More options"
              className="rounded-md p-1 text-slate-400 hover:text-slate-600"
            >
              <MoreHorizontal className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Category Pill */}
        <span className="mb-2 inline-block rounded-md bg-[#F9EDD2] px-2.5 py-0.5 text-xs font-medium text-[#8E6A23]">
          Discussion
        </span>

        {/* Title & Excerpt */}
        <h3 className="mb-1.5 line-clamp-2 text-sm font-bold leading-snug text-slate-900">
          Lessons from shipping my first full-stack JavaScript app
        </h3>
        <p className="mb-3 line-clamp-2 text-xs leading-relaxed text-slate-600">
          After months of learning JavaScript, I finally built my first
          full-stack application. The biggest lesson I learned is that
          consistency matters more than perfection.
        </p>

        {/* Tags */}
        <div className="mb-4 flex flex-wrap gap-1.5">
          {["Programming", "Learning", "Career"].map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-[#E9EFF3] px-2 py-0.5 text-[11px] font-medium text-slate-700"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div>
        {/* Metrics Row */}
        <div className="flex items-center gap-4 border-b border-slate-100 pb-2.5 text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <FaHeart className="h-3.5 w-3.5" /> {likes}
          </span>
          <span className="flex items-center gap-1">
            <MessageSquare className="h-3.5 w-3.5" /> 32
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-2.5 text-xs font-medium text-slate-600">
          <button
            onClick={() => {
              setIsLiked((v) => !v);
              setLikes((n) => (isLiked ? n - 1 : n + 1));
            }}
            className={`flex items-center gap-1.5 text-sm transition-colors duration-200 ${
              isLiked
                ? "font-semibold text-red-500"
                : "text-(--text-secondary) "
            }`}
          >
            {isLiked ? (
              <FaHeart
                className={`size-3.5 transition-transform duration-200 ${
                  isLiked ? "scale-110" : "hover:scale-110"
                }`}
                color={isLiked ? "#EF4444" : "currentColor"}
              />
            ) : (
              <FaRegHeart />
            )}
          </button>

          <button className="flex items-center gap-1 transition-colors hover:text-[#17464C]">
            <MessageSquare className="h-3.5 w-3.5" /> Comment
          </button>
          <button className="flex items-center gap-1 transition-colors hover:text-[#17464C]">
            <Share2 className="h-3.5 w-3.5" /> Share
          </button>
          <button
            onClick={() => setIsSaved((v) => !v)}
            className={`flex items-center gap-1 transition-colors hover:text-[#17464C] ${
              isSaved ? "font-semibold text-[#17464C]" : ""
            }`}
          >
            <Bookmark
              className="h-3.5 w-3.5"
              fill={isSaved ? "currentColor" : "none"}
            />
            Saved
          </button>
        </div>
      </div>
    </article>
  );
}

export function QuestionCard() {
  const [isUpvoted, setIsUpvoted] = useState(false);
  const [upvotes, setUpvotes] = useState(64);
  const [isSaved, setIsSaved] = useState(true);

  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition-all hover:border-[#17464C]/40 hover:shadow-md">
      <div>
        {/* Status Badges */}
        <div className="mb-3 flex items-center gap-2">
          <span className="rounded-md bg-[#F9EDD2] px-2.5 py-0.5 text-xs font-medium text-[#8E6A23]">
            Question
          </span>
          <span className="inline-flex items-center gap-1 rounded-md bg-[#DCF3E6] px-2.5 py-0.5 text-xs font-medium text-[#1E7546]">
            <CheckCircle2 className="h-3.5 w-3.5" /> Answered
          </span>
        </div>

        {/* Title & Excerpt */}
        <h3 className="mb-1.5 line-clamp-2 text-sm font-bold leading-snug text-slate-900">
          What is the best way to prepare for technical interviews as a
          beginner?
        </h3>
        <p className="mb-3 line-clamp-2 text-xs leading-relaxed text-slate-600">
          Should I focus more on building real-world projects, JavaScript
          fundamentals, or daily algorithm problem solving?
        </p>

        {/* Tags */}
        <div className="mb-4 flex flex-wrap gap-1.5">
          {["Interview", "Career", "JavaScript"].map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-[#E9EFF3] px-2 py-0.5 text-[11px] font-medium text-slate-700"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Action Footer */}
      <div className="flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs font-medium text-slate-600">
        <button
          onClick={() => {
            setIsUpvoted((v) => !v);
            setUpvotes((n) => (isUpvoted ? n - 1 : n + 1));
          }}
          className={`flex items-center gap-1 transition-colors hover:text-[#17464C] ${
            isUpvoted ? "font-semibold text-[#17464C]" : ""
          }`}
        >
          <ArrowBigUp
            className="h-4 w-4"
            fill={isUpvoted ? "currentColor" : "none"}
          />
          {upvotes}
        </button>
        <button className="flex items-center gap-1 transition-colors hover:text-[#17464C]">
          <MessageSquare className="h-3.5 w-3.5" /> Answer
        </button>
        <button className="flex items-center gap-1 transition-colors hover:text-[#17464C]">
          <Share2 className="h-3.5 w-3.5" /> Share
        </button>
        <button
          onClick={() => setIsSaved((v) => !v)}
          className={`flex items-center gap-1 transition-colors hover:text-[#17464C] ${
            isSaved ? "font-semibold text-[#17464C]" : ""
          }`}
        >
          <Bookmark
            className="h-3.5 w-3.5"
            fill={isSaved ? "currentColor" : "none"}
          />
          Saved
        </button>
      </div>
    </article>
  );
}

export function StudyGroupCard() {
  const [isJoined, setIsJoined] = useState(false);
  const [isSaved, setIsSaved] = useState(true);

  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition-all hover:border-[#17464C]/40 hover:shadow-md">
      <div>
        {/* Header */}
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-slate-900">
              Study Group
            </span>
            <span className="rounded-md bg-[#F9EDD2] px-2 py-0.5 text-xs font-medium text-[#8E6A23]">
              Group
            </span>
          </div>
          <span className="text-xs font-medium text-slate-400">Saved</span>
        </div>

        {/* Body */}
        <div className="mb-4 flex gap-3">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg bg-[#2C2C2E] px-2 text-center">
            <span className="font-serif text-xs font-medium tracking-wide text-amber-50/90">
              Next.js & DB
            </span>
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="mb-1 truncate text-sm font-bold text-slate-900">
              Full-Stack Architecture Circle
            </h3>
            <p className="mb-2 line-clamp-2 text-xs text-slate-600">
              Weekly code reviews, PostgreSQL schema design sessions, and mock
              system design interviews.
            </p>
            <div className="space-y-0.5 text-[11px] text-slate-500">
              <div className="flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5 text-slate-400" />
                <span>Public</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5 text-slate-400" />
                <span>1,240 members</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
        <div className="flex items-center gap-1.5">
          <button className="inline-flex items-center gap-1 rounded-lg bg-[#17464C] px-2.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#11353A]">
            Explore <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => setIsJoined((v) => !v)}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
              isJoined
                ? "bg-slate-200 text-slate-800"
                : "bg-[#285A61] text-white hover:bg-[#1F484E]"
            }`}
          >
            {isJoined ? "Joined" : "Join"}
          </button>
        </div>

        <div className="flex items-center gap-2 text-slate-500">
          <button
            aria-label="Share group"
            className="transition-colors hover:text-slate-800"
          >
            <Share2 className="h-4 w-4" />
          </button>
          <button
            onClick={() => setIsSaved((v) => !v)}
            aria-label="Save group"
            className={`transition-colors hover:text-slate-800 ${
              isSaved ? "text-[#17464C]" : ""
            }`}
          >
            <Bookmark
              className="h-4 w-4"
              fill={isSaved ? "currentColor" : "none"}
            />
          </button>
        </div>
      </div>
    </article>
  );
}

export function ResourceCard() {
  const [isSaved, setIsSaved] = useState(true);

  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition-all hover:border-[#17464C]/40 hover:shadow-md">
      <div>
        <div className="mb-3 flex items-center justify-between">
          <span className="rounded-md bg-[#E9EFF3] px-2.5 py-0.5 text-xs font-medium text-slate-700">
            Guide
          </span>
          <span className="text-[11px] text-slate-400">8 min read</span>
        </div>

        <h3 className="mb-1.5 line-clamp-2 text-sm font-bold leading-snug text-slate-900">
          System Design Cheatsheet for Frontend & Full-Stack Engineers
        </h3>
        <p className="mb-3 line-clamp-2 text-xs leading-relaxed text-slate-600">
          A practical breakdown of caching strategies, rate limiting, and
          database indexing for modern web apps.
        </p>

        <div className="mb-4 flex flex-wrap gap-1.5">
          {["System Design", "Architecture"].map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-[#E9EFF3] px-2 py-0.5 text-[11px] font-medium text-slate-700"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs font-medium text-slate-600">
        <button className="inline-flex items-center gap-1 font-semibold text-[#17464C] hover:underline">
          <FileText className="h-3.5 w-3.5" /> Read Guide
        </button>

        <div className="flex items-center gap-2.5">
          <button className="flex items-center gap-1 transition-colors hover:text-[#17464C]">
            <Share2 className="h-3.5 w-3.5" /> Share
          </button>
          <button
            onClick={() => setIsSaved((v) => !v)}
            className={`flex items-center gap-1 transition-colors hover:text-[#17464C] ${
              isSaved ? "font-semibold text-[#17464C]" : ""
            }`}
          >
            <Bookmark
              className="h-3.5 w-3.5"
              fill={isSaved ? "currentColor" : "none"}
            />
            Saved
          </button>
        </div>
      </div>
    </article>
  );
}

const tabs = ["All", "Discussions", "Questions", "Groups"] as const;

export default function BookmarksPage() {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("All");
  const [search, setSearch] = useState("");

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Saved Bookmarks
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Your saved community discussions, answered questions, and study
            groups.
          </p>
        </div>

        {/* Search Input */}
        <div className="flex w-full items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 shadow-2xs sm:w-72">
          <Search className="h-4 w-4 shrink-0 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search bookmarks..."
            className="w-full bg-transparent text-xs text-slate-800 outline-none placeholder:text-slate-400"
          />
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              activeTab === tab
                ? "bg-[#17464C] text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* 3 or 4 Cards Inline Grid (1 col mobile -> 2 col tablet -> 3 col desktop -> 4 col wide) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {(activeTab === "All" || activeTab === "Discussions") && (
          <DiscussionCard />
        )}
        {(activeTab === "All" || activeTab === "Questions") && <QuestionCard />}
        {(activeTab === "All" || activeTab === "Groups") && <StudyGroupCard />}
        {activeTab === "All" && <ResourceCard />}
      </div>
    </div>
  );
}
