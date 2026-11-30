"use client";

import React from "react";
import Link from "next/link";
import {
  FiAward,
  FiDownload,
  FiEdit,
  FiLock,
  FiLogOut,
  FiShare2,
  FiStar,
  FiZap,
} from "react-icons/fi";
import { FaFire, FaTrophy } from "react-icons/fa";
import {
  FaGithub,
  FaLinkedinIn,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import type {
  AchievementsCardProps,
  BadgeItem,
  QuickActionsCardProps,
  SocialLinkItem,
  SocialLinksCardProps,
} from "@/PROFILE_COMPONENTS/Profile_Types/ProfilePage";

const AchievementsCard: React.FC<AchievementsCardProps> = ({
  badges,
  onViewAll,
}) => (
  <div className="rounded-2xl border border-white/80 bg-[#F7FAFF]/90 p-5 shadow-[0_4px_20px_-4px_rgba(20,56,130,0.06)] transition-colors dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-none">
    <div className="mb-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <FaTrophy className="h-4 w-4 text-(--accent-color)" />
        <h3 className="font-semibold text-(--text-primary)">Achievements</h3>
      </div>
      <button
        type="button"
        onClick={onViewAll}
        className="cursor-pointer text-xs font-medium text-(--text-secondary) transition hover:text-(--accent-color)"
      >
        View All →
      </button>
    </div>

    <div className="grid grid-cols-4 gap-2 text-center">
      {badges.map((badge) => (
        <div key={badge.id} className="flex flex-col items-center gap-2">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-full text-amber-500 shadow-inner"
            style={{
              backgroundColor:
                "color-mix(in srgb, var(--accent-color) 12%, var(--card-bg))",
            }}
          >
            {badge.icon}
          </div>
          <span className="text-[11px] font-medium leading-tight text-(--text-secondary)">
            {badge.title}
          </span>
        </div>
      ))}
    </div>
  </div>
);

const SocialLinksCard: React.FC<SocialLinksCardProps> = ({ links }) => (
  <div className="rounded-2xl border border-white/80 bg-[#F7FAFF]/90 p-5 shadow-[0_4px_20px_-4px_rgba(20,56,130,0.06)] transition-colors dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-none">
    <div className="mb-2 flex items-center gap-2">
      <FiShare2 className="h-4 w-4 text-(--accent-color)" />
      <h3 className="font-semibold text-(--text-primary)">Social Links</h3>
    </div>
    <p className="mb-4 text-xs text-(--text-secondary)">Connect with me:</p>

    <div className="flex items-center justify-center gap-4">
      {links.map((item) => (
        <a
          key={item.name}
          href={item.url}
          target="_blank"
          rel="noreferrer"
          aria-label={item.name}
          className={`flex h-10 w-10 items-center justify-center rounded-full text-white transition hover:scale-105 ${item.bgClass}`}
        >
          {item.icon}
        </a>
      ))}
    </div>
  </div>
);

const QuickActionsCard: React.FC<QuickActionsCardProps> = ({ onAction }) => (
  <div className="rounded-2xl border border-white/80 bg-[#F7FAFF]/90 p-5 shadow-[0_4px_20px_-4px_rgba(20,56,130,0.06)] transition-colors dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-none">
    <div className="mb-4 flex items-center gap-2">
      <FiZap className="h-4 w-4 text-(--accent-color)" />
      <h3 className="font-semibold text-(--text-primary)">Quick Actions</h3>
    </div>

    <div className="grid grid-cols-2 gap-2.5 text-xs font-medium">
      <button
        type="button"
        onClick={() => onAction("change-password")}
        className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-(--text-primary) shadow-sm transition hover:border-(--accent-color) dark:border-slate-700 dark:bg-slate-800 dark:shadow-none"
      >
        <FiLock className="h-3.5 w-3.5 shrink-0 text-(--accent-color)" />
        <span className="truncate">Change Password</span>
      </button>

      <Link
        href="/profile/edit"
        className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-(--text-primary) shadow-sm transition hover:border-(--accent-color) dark:border-slate-700 dark:bg-slate-800 dark:shadow-none"
      >
        <FiEdit className="h-3.5 w-3.5 shrink-0 text-(--accent-color)" />
        <span className="truncate">Update Profile</span>
      </Link>

      <button
        type="button"
        onClick={() => onAction("download-certificate")}
        className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-(--text-primary) shadow-sm transition hover:border-(--accent-color) dark:border-slate-700 dark:bg-slate-800 dark:shadow-none"
      >
        <FiDownload className="h-3.5 w-3.5 shrink-0 text-(--accent-color)" />
        <span className="truncate">Download Certificate</span>
      </button>

      <button
        type="button"
        onClick={() => onAction("logout")}
        className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-(--text-primary) shadow-sm transition hover:border-(--accent-color) dark:border-slate-700 dark:bg-slate-800 dark:shadow-none"
      >
        <FiLogOut className="h-3.5 w-3.5 shrink-0 text-(--accent-color)" />
        <span className="truncate">Logout</span>
      </button>
    </div>
  </div>
);

export default function ProfileHighlights() {
  const badges: BadgeItem[] = [
    {
      id: 1,
      title: "Top Learner",
      icon: <FaTrophy className="h-5 w-5 text-amber-500" />,
    },
    {
      id: 2,
      title: "Quiz Master",
      icon: <FiStar className="h-5 w-5 text-(--accent-color)" />,
    },
    {
      id: 3,
      title: "7 Day Streak",
      icon: <FaFire className="h-5 w-5 text-orange-500" />,
    },
    {
      id: 4,
      title: "AI Explorer",
      icon: <FiAward className="h-5 w-5 text-(--accent-color)" />,
    },
  ];

  const socialLinks: SocialLinkItem[] = [
    {
      name: "GitHub",
      url: "#",
      bgClass: "bg-slate-900",
      icon: <FaGithub className="h-4 w-4" />,
    },
    {
      name: "YouTube",
      url: "#",
      bgClass: "bg-red-600",
      icon: <FaYoutube className="h-4 w-4" />,
    },
    {
      name: "LinkedIn",
      url: "#",
      bgClass: "bg-sky-600",
      icon: <FaLinkedinIn className="h-4 w-4" />,
    },
    {
      name: "X",
      url: "#",
      bgClass: "bg-slate-900",
      icon: <FaXTwitter className="h-4 w-4" />,
    },
  ];

  const handleAction = (actionName: string) => {
    console.log("Triggered action:", actionName);
  };

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
      <AchievementsCard
        badges={badges}
        onViewAll={() => handleAction("view-all-badges")}
      />
      <SocialLinksCard links={socialLinks} />
      <QuickActionsCard onAction={handleAction} />
    </div>
  );
}
