"use client";

import { user } from "@/COMPONENTS/Shere/Navbar";
import { Search, ChevronDown, Menu, UserRound, Settings } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import NotificationsDropdown from "@/COMPONENTS/Shere/NotificationsDropdown";
import type { TopBarProps } from "@/DASHBOARDCOMPONENTS/Dashboard_Types.ts/MainDashbord";
import { BiSolidDashboard } from "react-icons/bi";
import { usePathname } from "next/navigation";
import { useOptionalDashboardSidebar } from "@/DASHBOARDCOMPONENTS/Dashboard_Sidebar_Context";

const DashboardNavBar = ({ onOpenMobileSidebar }: TopBarProps) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const dashboardSidebar = useOptionalDashboardSidebar();
  const openMobileSidebar =
    onOpenMobileSidebar ??
    (pathname === "/dashboard" && dashboardSidebar
      ? () => dashboardSidebar.setIsMobileSidebarOpen(true)
      : undefined);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setIsProfileOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsProfileOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const profileOptions = [
    {
      label: "My Profile",
      icon: UserRound,
      href: "/profile",
    },
    {
      label: "Dashboard",
      icon: BiSolidDashboard,
      href: "/dashboard",
    },
    {
      label: "Settings",
      icon: Settings,
      href: "/settings",
    },
  ];

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-(--border-color) bg-(--page-bg)/95 px-4 backdrop-blur-md sm:px-6">
      {/* Left Actions */}
      <div className="flex w-full min-w-0 max-w-md flex-1 items-center gap-2 sm:gap-3">
        {openMobileSidebar && (
          <button
            type="button"
            onClick={openMobileSidebar}
            className="rounded-xl border border-(--border-color) bg-(--card-bg) p-2 text-(--text-primary) hover:bg-(--accent-soft) lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        )}

        <div className="relative w-full min-w-0">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-(--text-secondary)" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full rounded-full border border-(--border-color) bg-(--card-bg) py-2 pl-10 pr-4 text-sm text-(--text-primary) placeholder:text-(--text-secondary) focus:border-(--accent-color) focus:outline-none focus:ring-2 focus:ring-(--accent-color)/20"
          />
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <NotificationsDropdown />

        {/* Profile Dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            type="button"
            onClick={() => setIsProfileOpen((prev) => !prev)}
            aria-expanded={isProfileOpen}
            aria-haspopup="menu"
            className="flex shrink-0 items-center gap-2 rounded-full border border-(--border-color) bg-(--card-bg) py-1 pl-1.5 pr-3 transition-colors hover:bg-(--accent-soft)"
          >
            <div className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-(--accent-color) text-xs font-semibold text-white">
              {user?.image ? (
                <Image
                  src={user.image}
                  alt={user?.name || "Profile"}
                  fill
                  sizes="32px"
                  className="object-cover"
                />
              ) : (
                "MH"
              )}
            </div>

            <span className="hidden text-sm font-medium text-(--text-primary) sm:inline">
              {user?.name || "Mehedi"}
            </span>

            <ChevronDown
              className={`h-4 w-4 text-(--text-secondary) transition-transform ${
                isProfileOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isProfileOpen && (
            <div
              role="menu"
              className="absolute right-0 top-full z-50 mt-3 w-56 overflow-hidden rounded-xl border border-(--border-color) bg-(--card-bg) p-2 shadow-xl"
            >
              <div className="border-b border-(--border-color) px-3 py-3">
                <p className="truncate text-sm font-semibold text-(--text-primary)">
                  {user?.name || "Mehedi"}
                </p>
                <p className="truncate text-xs text-(--text-secondary)">
                  {user?.email || "Welcome back"}
                </p>
              </div>

              <div className="py-2">
                {profileOptions.map(({ label, icon: Icon, href }) => (
                  <a
                    key={label}
                    href={href}
                    role="menuitem"
                    onClick={() => setIsProfileOpen(false)}
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-(--text-primary) transition-colors hover:bg-(--accent-soft)"
                  >
                    <Icon className="h-4 w-4 text-(--text-secondary)" />
                    {label}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default DashboardNavBar;
