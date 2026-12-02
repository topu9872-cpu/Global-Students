"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FiDownload,
  FiEdit,
  FiGlobe,
  FiLock,
  FiLogOut,
  FiShare2,
  FiZap,
} from "react-icons/fi";
import { FaTrophy } from "react-icons/fa";

import type {
  AchievementsCardProps,
  BadgeItem,
  QuickActionsCardProps,
  SocialLinkItem,
  SocialLinksCardProps,
  ProfileSocialLink,
} from "@/PROFILE_COMPONENTS/Profile_Types/ProfilePage";
import {
  getProfileSnapshot,
  parseStoredProfileSocialLinks,
  subscribeToProfile,
} from "@/PROFILE_COMPONENTS/ProfileStorage";
import LogoutModal from "./profile.LogoutModal";
import { SOCIAL_PLATFORMS } from "./SocialPlatforms";

const normalizePlatform = (value: string) => {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
};

const matchesPlatformAlias = (platform: string, alias: string) => {
  const normalizedAlias = normalizePlatform(alias);
  return (
    platform === normalizedAlias ||
    (normalizedAlias.length > 1 && platform.includes(normalizedAlias))
  );
};

const getSocialPlatform = (platform: string, url: string) => {
  const normalizedPlatform = normalizePlatform(platform);
  const hostname = new URL(url).hostname.toLowerCase().replace(/^www\./, "");

  const domainPlatform = SOCIAL_PLATFORMS.find(({ domains }) =>
    domains.some(
      (domain) => hostname === domain || hostname.endsWith(`.${domain}`),
    ),
  );
  if (domainPlatform) return domainPlatform;

  return SOCIAL_PLATFORMS.find(({ aliases }) =>
    aliases.some((alias) => matchesPlatformAlias(normalizedPlatform, alias)),
  );
};

const getSafeSocialUrl = (value: string) => {
  if (!value.trim()) return null;

  try {
    const url = new URL(value);
    if (url.protocol === "http:" || url.protocol === "https:") {
      return url.href;
    }
    console.error("Ignoring a social link with an unsupported URL protocol.");
  } catch (error) {
    console.error("Ignoring an invalid saved social link URL:", error);
  }
  return null;
};

const createSocialLinkItems = (links: ProfileSocialLink[]): SocialLinkItem[] => {
  return links.flatMap((link) => {
    const url = getSafeSocialUrl(link.url);
    if (!url) return [];

    const platform = getSocialPlatform(link.platform, url);
    const platformLabel = link.platform.trim();
    const name =
      platformLabel ||
      platform?.name ||
      new URL(url).hostname.replace(/^www\./, "");
    const Icon = platform?.Icon;

    return [
      {
        name,
        url,
        bgClass: platform?.bgClass ?? "bg-(--accent-color)",
        icon: Icon ? (
          <Icon className={`h-5 w-5 ${platform.iconClass ?? "text-white"}`} />
        ) : platformLabel ? (
          <span className="text-sm font-bold text-white">
            {platformLabel.slice(0, 1).toUpperCase()}
          </span>
        ) : (
          <FiGlobe className="h-5 w-5 text-white" />
        ),
      },
    ];
  });
};

const AchievementsCard: React.FC<AchievementsCardProps> = ({
  badges,
  onViewAll,
}) => (
  <div className="rounded-2xl border border-(--border-color) bg-(--card-bg) p-5 shadow-sm transition-colors">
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
  <div className="rounded-2xl border border-(--border-color) bg-(--card-bg) p-5 shadow-sm transition-colors">
    <div className="mb-2 flex items-center gap-2">
      <FiShare2 className="h-4 w-4 text-(--accent-color)" />
      <h3 className="font-semibold text-(--text-primary)">Social Links</h3>
    </div>
    <p className="mb-4 text-xs text-(--text-secondary)">Connect with me:</p>

    {links.length > 0 ? (
      <div className="flex flex-wrap items-center justify-center gap-3">
        {links.map((item) => (
          <a
            key={`${item.name}-${item.url}`}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.name}
            title={item.name}
            className={`flex h-10 w-10 items-center justify-center rounded-full text-white transition hover:scale-105 ${item.bgClass}`}
          >
            {item.icon}
          </a>
        ))}
      </div>
    ) : (
      <p className="rounded-xl bg-(--page-bg) px-3 py-4 text-center text-xs text-(--text-secondary)">
        No social links added yet.
      </p>
    )}
  </div>
);

const QuickActionsCard: React.FC<QuickActionsCardProps> = ({ onAction }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="rounded-2xl border border-(--border-color) bg-(--card-bg) p-5 shadow-sm transition-colors">
      <div className="mb-4 flex items-center gap-2">
        <FiZap className="h-4 w-4 text-(--accent-color)" />
        <h3 className="font-semibold text-(--text-primary)">Quick Actions</h3>
      </div>

      <div className="grid grid-cols-2 gap-2.5 text-xs font-medium">
        <button
          type="button"
          onClick={() => onAction("change-password")}
          className="flex cursor-pointer items-center gap-2 rounded-xl  bg-(--card-bg) px-3 py-2.5 border border-(--accent-color) text-(--accent-color) shadow-sm transition hover:border-(--accent-color) hover:bg-(--page-bg)"
        >
          <FiLock className="h-3.5 w-3.5 shrink-0 text-(--accent-color)" />
          <span className="truncate">Change Password</span>
        </button>

        <Link
          href="/profile/edit"
          className="flex cursor-pointer items-center gap-2 rounded-xl border border-(--accent-color) text-(--accent-color) bg-(--card-bg) px-3 py-2.5  shadow-sm transition hover:border-(--accent-color) hover:bg-(--page-bg)"
        >
          <FiEdit className="h-3.5 w-3.5 shrink-0 text-(--accent-color)" />
          <span className="truncate">Update Profile</span>
        </Link>

        <button
          type="button"
          onClick={() => onAction("download-certificate")}
          className="flex cursor-pointer items-center gap-2 border border-(--accent-color) text-(--accent-color) rounded-xl  bg-(--card-bg) px-3 py-2.5 shadow-sm transition hover:border-(--accent-color) hover:bg-(--page-bg)"
        >
          <FiDownload className="h-3.5 w-3.5 shrink-0 text-(--accent-color)" />
          <span className="truncate">Download Certificate</span>
        </button>

        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="flex w-full cursor-pointer items-center gap-2 rounded-xl border border-(--accent-color) bg-(--card-bg) px-3 py-2.5 text-(--accent-color) shadow-sm transition hover:border-red-500 hover:bg-(--page-bg) hover:text-red-500"
        >
          <FiLogOut className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">Logout</span>
        </button>

        <LogoutModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
      </div>
    </div>
  );
};

const ProfileHighlights = () => {
  const profileSnapshot = useSyncExternalStore(
    subscribeToProfile,
    getProfileSnapshot,
    () => "",
  );
  const socialLinks = useMemo(
    () => createSocialLinkItems(parseStoredProfileSocialLinks(profileSnapshot)),
    [profileSnapshot],
  );

  const badges: BadgeItem[] = [
    {
      id: 1,
      title: "Top Learner",
      icon: <FaTrophy className="h-8 w-8 text-yellow-500" />

    },
    {
      id: 2,
      title: "Quiz Master",
      icon: (
        <Image
          src="https://i.ibb.co.com/wZw7nz3Y/icons8-quiz-game-contestants-100.png"
          alt="Quiz Master"
          width={40}
          height={40}
          sizes="40px"
          className="w-10 h-10 object-contain bg-none"
        />
      ),
    },
    {
      id: 3,
      title: "7 Day Streak",
      icon: (
        <Image
          src="https://i.ibb.co.com/LDB1R9Dm/icons8-fire-100.png"
          alt="Streak"
          width={40}
          height={40}
          sizes="40px"
          className="w-10 h-10 object-contain"
        />
      ),
    },
    {
      id: 4,
      title: "AI Explorer",
      icon: (
        <Image
          src="https://i.ibb.co.com/9Hv2VQP2/icons8-ai-100.png"
          alt="AI Explorer"
          width={40}
          height={40}
          sizes="40px"
          className="w-10 h-10 object-contain"
        />
      ),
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
};

export default ProfileHighlights;
