"use client";

import React, { useMemo, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  FiAward,
  FiDownload,
  FiEdit,
  FiGlobe,
  FiLock,
  FiLogOut,
  FiShare2,
  FiStar,
  FiZap,
} from "react-icons/fi";
import { FaFire, FaTrophy } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import type { IconType } from "react-icons";
import {
  SiBehance,
  SiBitbucket,
  SiBluesky,
  SiDiscord,
  SiDevdotto,
  SiDribbble,
  SiFacebook,
  SiGithub,
  SiGitlab,
  SiInstagram,
  SiLinktree,
  SiMastodon,
  SiMedium,
  SiPatreon,
  SiPinterest,
  SiReddit,
  SiSnapchat,
  SiSoundcloud,
  SiSpotify,
  SiStackoverflow,
  SiSubstack,
  SiTelegram,
  SiThreads,
  SiTiktok,
  SiTwitch,
  SiTumblr,
  SiVimeo,
  SiWhatsapp,
  SiX,
  SiYoutube,
} from "react-icons/si";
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

type SocialPlatform = {
  name: string;
  aliases: string[];
  domains: string[];
  Icon: IconType;
  bgClass: string;
  iconClass?: string;
};

const SOCIAL_PLATFORMS: SocialPlatform[] = [
  {
    name: "Website",
    aliases: ["website", "portfolio", "web"],
    domains: [],
    Icon: FiGlobe,
    bgClass: "bg-(--accent-color)",
  },
  {
    name: "GitHub",
    aliases: ["github"],
    domains: ["github.com", "github.io"],
    Icon: SiGithub,
    bgClass: "bg-slate-950",
  },
  {
    name: "GitLab",
    aliases: ["gitlab"],
    domains: ["gitlab.com"],
    Icon: SiGitlab,
    bgClass: "bg-orange-600",
  },
  {
    name: "Bitbucket",
    aliases: ["bitbucket"],
    domains: ["bitbucket.org"],
    Icon: SiBitbucket,
    bgClass: "bg-blue-700",
  },
  {
    name: "Instagram",
    aliases: ["instagram"],
    domains: ["instagram.com"],
    Icon: SiInstagram,
    bgClass: "bg-linear-to-br from-purple-500 via-pink-500 to-amber-400",
  },
  {
    name: "LinkedIn",
    aliases: ["linkedin"],
    domains: ["linkedin.com", "lnkd.in"],
    Icon: FaLinkedin,
    bgClass: "bg-sky-700",
  },
  {
    name: "X",
    aliases: ["x", "xtwitter", "twitter"],
    domains: ["x.com", "twitter.com"],
    Icon: SiX,
    bgClass: "bg-black",
  },
  {
    name: "YouTube",
    aliases: ["youtube", "yt"],
    domains: ["youtube.com", "youtu.be"],
    Icon: SiYoutube,
    bgClass: "bg-red-600",
  },
  {
    name: "TikTok",
    aliases: ["tiktok"],
    domains: ["tiktok.com"],
    Icon: SiTiktok,
    bgClass: "bg-slate-950",
  },
  {
    name: "Facebook",
    aliases: ["facebook", "fb"],
    domains: ["facebook.com", "fb.com", "fb.me"],
    Icon: SiFacebook,
    bgClass: "bg-blue-600",
  },
  {
    name: "Discord",
    aliases: ["discord"],
    domains: ["discord.com", "discord.gg"],
    Icon: SiDiscord,
    bgClass: "bg-indigo-500",
  },
  {
    name: "Telegram",
    aliases: ["telegram"],
    domains: ["telegram.org", "t.me"],
    Icon: SiTelegram,
    bgClass: "bg-sky-500",
  },
  {
    name: "WhatsApp",
    aliases: ["whatsapp"],
    domains: ["whatsapp.com", "wa.me"],
    Icon: SiWhatsapp,
    bgClass: "bg-green-600",
  },
  {
    name: "Reddit",
    aliases: ["reddit"],
    domains: ["reddit.com"],
    Icon: SiReddit,
    bgClass: "bg-orange-600",
  },
  {
    name: "Twitch",
    aliases: ["twitch"],
    domains: ["twitch.tv"],
    Icon: SiTwitch,
    bgClass: "bg-violet-600",
  },
  {
    name: "Threads",
    aliases: ["threads"],
    domains: ["threads.net"],
    Icon: SiThreads,
    bgClass: "bg-slate-950",
  },
  {
    name: "Pinterest",
    aliases: ["pinterest"],
    domains: ["pinterest.com", "pin.it"],
    Icon: SiPinterest,
    bgClass: "bg-red-700",
  },
  {
    name: "Snapchat",
    aliases: ["snapchat"],
    domains: ["snapchat.com"],
    Icon: SiSnapchat,
    bgClass: "bg-[#FFFC00]",
    iconClass: "text-slate-950",
  },
  {
    name: "Mastodon",
    aliases: ["mastodon"],
    domains: ["mastodon.social", "mastodon.online"],
    Icon: SiMastodon,
    bgClass: "bg-violet-600",
  },
  {
    name: "Medium",
    aliases: ["medium"],
    domains: ["medium.com"],
    Icon: SiMedium,
    bgClass: "bg-slate-950",
  },
  {
    name: "DEV Community",
    aliases: ["devto", "devcommunity"],
    domains: ["dev.to"],
    Icon: SiDevdotto,
    bgClass: "bg-slate-950",
  },
  {
    name: "Stack Overflow",
    aliases: ["stackoverflow"],
    domains: ["stackoverflow.com"],
    Icon: SiStackoverflow,
    bgClass: "bg-orange-500",
  },
  {
    name: "Behance",
    aliases: ["behance"],
    domains: ["behance.net"],
    Icon: SiBehance,
    bgClass: "bg-blue-700",
  },
  {
    name: "Dribbble",
    aliases: ["dribbble"],
    domains: ["dribbble.com"],
    Icon: SiDribbble,
    bgClass: "bg-pink-500",
  },
  {
    name: "Bluesky",
    aliases: ["bluesky"],
    domains: ["bsky.app"],
    Icon: SiBluesky,
    bgClass: "bg-sky-500",
  },
  {
    name: "Spotify",
    aliases: ["spotify"],
    domains: ["spotify.com"],
    Icon: SiSpotify,
    bgClass: "bg-green-600",
  },
  {
    name: "SoundCloud",
    aliases: ["soundcloud"],
    domains: ["soundcloud.com"],
    Icon: SiSoundcloud,
    bgClass: "bg-orange-500",
  },
  {
    name: "Vimeo",
    aliases: ["vimeo"],
    domains: ["vimeo.com"],
    Icon: SiVimeo,
    bgClass: "bg-sky-600",
  },
  {
    name: "Tumblr",
    aliases: ["tumblr"],
    domains: ["tumblr.com"],
    Icon: SiTumblr,
    bgClass: "bg-blue-900",
  },
  {
    name: "Patreon",
    aliases: ["patreon"],
    domains: ["patreon.com"],
    Icon: SiPatreon,
    bgClass: "bg-rose-600",
  },
  {
    name: "Substack",
    aliases: ["substack"],
    domains: ["substack.com"],
    Icon: SiSubstack,
    bgClass: "bg-orange-600",
  },
  {
    name: "Linktree",
    aliases: ["linktree"],
    domains: ["linktr.ee"],
    Icon: SiLinktree,
    bgClass: "bg-emerald-600",
  },
];

function normalizePlatform(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function getSocialPlatform(platform: string, url: string) {
  const normalizedPlatform = normalizePlatform(platform);
  const hostname = new URL(url).hostname.toLowerCase().replace(/^www\./, "");

  const domainPlatform = SOCIAL_PLATFORMS.find(({ domains }) =>
    domains.some(
      (domain) => hostname === domain || hostname.endsWith(`.${domain}`),
    ),
  );
  if (domainPlatform) return domainPlatform;

  return SOCIAL_PLATFORMS.find(({ aliases }) =>
    aliases.some((alias) => {
      const normalizedAlias = normalizePlatform(alias);
      return (
        normalizedPlatform === normalizedAlias ||
        (normalizedAlias.length > 1 &&
          normalizedPlatform.includes(normalizedAlias))
      );
    }),
  );
}

function getSafeSocialUrl(value: string) {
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
}

function createSocialLinkItems(links: ProfileSocialLink[]): SocialLinkItem[] {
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
}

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
      <p className="rounded-xl bg-slate-50 px-3 py-4 text-center text-xs text-(--text-secondary) dark:bg-slate-800/50">
        No social links added yet.
      </p>
    )}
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
      icon: (
        <img
          src="https://i.ibb.co.com/WW40dNg7/icons8-trophy-100-1.png"
          alt="Top Learner"
          className="w-10 h-10 object-contain"
        />
      ),
    },
    {
      id: 2,
      title: "Quiz Master",
      icon: (
        <img
          src="https://i.ibb.co.com/0R46NXBJ/icons8-quiz.jpg"
          alt="Quiz Master"
          className="w-10 h-10 object-contain"
        />
      ),
    },
    {
      id: 3,
      title: "7 Day Streak",
      icon: (
        <img
          src="https://i.ibb.co.com/LDB1R9Dm/icons8-fire-100.png"
          alt="Streak"
          className="w-10 h-10 object-contain"
        />
      ),
    },
    {
      id: 4,
      title: "AI Explorer",
      icon: (
        <img
          src="https://i.ibb.co.com/9Hv2VQP2/icons8-ai-100.png"
          alt="AI Explorer"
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
}
