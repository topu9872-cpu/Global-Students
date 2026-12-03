"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BadgeCheck } from "lucide-react";
import {
  FaBookOpen,
  FaCalendarAlt,
  FaGraduationCap,
  FaMapMarkerAlt,
  FaTrophy,
} from "react-icons/fa";
import { AiFillHome } from "react-icons/ai";
import { FaPencil, FaShield } from "react-icons/fa6";
import { IoSettingsSharp } from "react-icons/io5";
import { MdAccessTimeFilled } from "react-icons/md";
import type { ProfileHeaderProps } from "@/PROFILE_COMPONENTS/Profile_Types/ProfilePage";
import OneByOneBack from "@/COMPONENTS/Shere/One_by_one_back";

export const heaserStats = [
  {
    label: "Enrolled Courses",
    value: "12",
    icon: FaBookOpen,
    iconStyle: "text-(--accent-color)",
  },
  {
    label: "Learning Hours",
    value: "48.5h",
    icon: MdAccessTimeFilled,
    iconStyle: "text-(--accent-color)",
  },
  {
    label: "Certificates",
    value: "03",
    icon: FaTrophy,
    iconStyle: "text-yellow-500",
  },
];

const TABS = [
  { id: "overview", label: "Overview", Icon: AiFillHome, href: "/profile" },
  {
    id: "academic",
    label: "Academic Info",
    Icon: FaGraduationCap,
    href: "/academic",
  },
  { id: "security", label: "Security", Icon: FaShield, href: "/security" },
  {
    id: "settings",
    label: "Settings",
    Icon: IoSettingsSharp,
    href: "/settings",
  },
] as const;

const ProfileHeader = ({
  activeTab: controlledTab,
  onTabChange,
}: ProfileHeaderProps) => {
  const pathname = usePathname();
  const activeTab =
    controlledTab ??
    TABS.find((tab) => tab.href === pathname)?.id ??
    "overview";

  return (
    <div className="mx-auto w-full max-w-6xl space-y-3 sm:space-y-4">
      {/* Profile Banner */}
      <section className="relative isolate overflow-hidden bg-(--card-bg)">
        <div className="relative flex min-h-57.5 items-center sm:min-h-65">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/Gemini_Generated_Image_jj8eiljj8eiljj8e.jpg"
              alt="Profile cover"
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="rounded-b-3xl object-cover"
            />
          </div>

          {/* Dynamic Accent Tint */}
          <div
            className="pointer-events-none absolute inset-0 z-10 transition-all duration-500"
            style={{
              backgroundColor: "var(--accent-color)",
              opacity: 0.35,
              mixBlendMode: "color",
            }}
          />

          {/* Dynamic Accent Gradient */}
          <div
            className="pointer-events-none absolute inset-0 z-20 transition-all duration-500"
            style={{
              background: `linear-gradient(
                135deg,
                color-mix(in srgb, var(--accent-color) 21%, transparent),
                transparent 70%
              )`,
            }}
          />

          {/* Readability Overlay */}
          <div
            className="pointer-events-none absolute inset-0 z-20"
            style={{
              background: `linear-gradient(
                90deg,
                color-mix(in srgb, var(--card-bg) 85%, transparent),
                color-mix(in srgb, var(--card-bg) 45%, transparent),
                transparent
              )`,
            }}
          />

          {/* Profile Content */}
          <div className="relative z-30 flex w-full flex-col gap-4 px-4 py-5 sm:gap-6 sm:px-8 sm:py-7 md:flex-row md:items-center md:justify-between">
            {/* Profile Identity */}
            <div className="flex min-w-0 items-center gap-3.5 sm:gap-5">
              <div className="relative sm:-left-5 md:-left-8  shrink-0 -top-20">
                <OneByOneBack />
              </div>

              <div className="relative shrink-0">
                <div className="relative h-18 w-18 overflow-hidden rounded-full border-4 border-(--card-bg) bg-(--page-bg) shadow-lg sm:h-28 sm:w-28">
                  <Image
                    src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&auto=format&fit=crop&q=80"
                    alt="Profile picture"
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 72px, 112px"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="min-w-0 space-y-1.5 sm:space-y-2">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <h2 className="truncate text-lg font-extrabold tracking-tight text-(--text-primary) sm:text-2xl">
                    Mehedi Hasan Topu
                  </h2>

                  <BadgeCheck
                    className="h-4 w-4 shrink-0 sm:h-5 sm:w-5"
                    style={{
                      color: "var(--accent-color)",
                      fill: "var(--accent-color)",
                      stroke: "white",
                    }}
                  />
                </div>

                <div className="flex items-center gap-1.5 text-xs font-medium text-(--text-secondary) sm:text-sm">
                  <FaMapMarkerAlt className="h-3.5 w-3.5 shrink-0 text-(--accent-color) sm:h-4 sm:w-4" />
                  <span className="truncate">Student · Bangladesh</span>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-(--text-secondary) sm:text-sm">
                  <FaGraduationCap className="h-3.5 w-3.5 shrink-0 text-(--accent-color) sm:h-4 sm:w-4" />
                  <span className="truncate">Dream Big, Study Global</span>
                </div>

                <section className="grid grid-cols-1 gap-2 lg:grid-cols-3 lg:gap-4">
                  {heaserStats.map(
                    ({ label, value, icon: Icon, iconStyle }) => (
                      <div
                        key={label}
                        className="flex min-w-0 items-center gap-3 rounded-lg px-3 py-2 text-left sm:gap-3 sm:rounded-xl sm:px-4 sm:py-3"
                        style={{
                          backgroundColor:
                            "color-mix(in srgb, var(--accent-color) 10%, transparent)",
                          border:
                            "1px solid color-mix(in srgb, var(--accent-color) 20%, transparent)",
                          color: "var(--text-primary)",
                        }}
                      >
                        <div
                          className={`flex size-8 shrink-0 items-center justify-center rounded-lg sm:size-10 sm:rounded-xl ${iconStyle}`}
                        >
                          <Icon className="text-base sm:text-lg" />
                        </div>

                        <div className="min-w-0">
                          <h3 className="text-base font-semibold leading-tight sm:text-xl">
                            {value}
                          </h3>
                          <p className="truncate text-xs leading-tight sm:text-xs">
                            {label}
                          </p>
                        </div>
                      </div>
                    ),
                  )}
                </section>
              </div>
            </div>

            {/* Membership */}
            <div className="relative flex flex-wrap items-center justify-between gap-2.5 border-t border-(--border-color)/50 sm:gap-4 md:-top-5 md:flex-col md:items-end md:border-none md:pt-0">
              <div className="flex flex-wrap items-center gap-4 md:flex-col md:items-end">
                <Link
                  href="/profile/edit"
                  className="flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition-all active:scale-97 sm:gap-2 sm:text-sm"
                  style={{
                    backgroundColor:
                      "color-mix(in srgb, var(--accent-color) 10%, transparent)",
                    borderColor: "var(--accent-color) ",
                    color: "var(--text-primary)",
                  }}
                >
                  <FaPencil className="h-3 w-3 text-(--accent-color) sm:h-3.5 sm:w-3.5" />
                  Edit Profile
                </Link>

                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold shadow-md sm:gap-2 sm:px-4 sm:py-2"
                  style={{
                    backgroundColor: "var(--accent-color)",
                    color: "#ffd400",
                  }}
                >
                  <Image
                    src="https://img.icons8.com/?size=100&id=mjh5xubF6wM6&format=png&color=000000"
                    alt="Icon"
                    width={10}
                    height={10}
                    className="h-6 w-6 cursor-text"
                  />
                  Premium Member
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-(--text-secondary) sm:gap-2 sm:text-sm">
                <FaCalendarAlt className="h-3.5 w-3.5 shrink-0 text-(--accent-color) sm:h-4 sm:w-4" />

                <div className="leading-tight md:text-right">
                  <p
                    className="text-[11px] sm:text-xs"
                    style={{ color: "var(--text-primary)" }}
                  >
                    Member Since
                  </p>
                  <p className="font-semibold text-(--text-primary)">
                    Nov 2025
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Profile Navigation */}
      <nav
        aria-label="Profile navigation"
        className="flex gap-0.5 rounded-2xl bg-(--card-bg) p-1.5 shadow-sm sm:gap-2 sm:p-2"
      >
        {TABS.map(({ id, label, Icon, href }) => {
          const active = activeTab === id;
          const mobileLabel = id === "academic" ? "Academic" : label;

          return (
            <Link
              key={id}
              href={href}
              onClick={() => onTabChange?.(id)}
              aria-current={active ? "page" : undefined}
              aria-label={label}
              title={label}
              style={{
                backgroundColor: active
                  ? "var(--accent-color)"
                  : "color-mix(in srgb, var(--accent-color) 10%, transparent)",
              }}
              className={`flex min-w-0 flex-1 cursor-pointer items-center justify-center gap-0.5 rounded-full border border-(--accent-color) px-1 py-2 text-[10px] font-semibold whitespace-nowrap transition-all active:scale-97 sm:gap-2 sm:px-4 sm:py-3 sm:text-sm ${
                active
                  ? "text-white shadow-sm"
                  : "text-(--text-secondary) hover:bg-(--page-bg)"
              }`}
            >
              <Icon
                className="h-3 w-3 shrink-0 sm:h-4 sm:w-4"
                style={{
                  color: active ? "#ffffff" : "var(--accent-color)",
                }}
              />
              <span className="sm:hidden">{mobileLabel}</span>
              <span className="hidden sm:inline">{label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default ProfileHeader;
