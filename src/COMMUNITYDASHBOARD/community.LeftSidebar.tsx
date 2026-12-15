"use client";
import {
  FileText,
  Users,
  MessageSquare,
  Bookmark,
  PanelsTopLeft,
} from "lucide-react";
import Link from "next/link";
import { IoIosPeople } from "react-icons/io";

interface LeftSidebarProps {
  activeNav: string;
  onSelectNav: (nav: string) => void;
}

export function LeftSidebar({ activeNav, onSelectNav }: LeftSidebarProps) {
  const communityLinks = [
    { name: "Feed", href: "/community", icon: FileText },

    {
      name: "Study Groups",
      href: "/community/study-groups",
      icon: IoIosPeople,
    },
    { name: "People", href: "/community/people", icon: Users },
    {
      name: "Messages",
      href: "/community/messages",
      icon: MessageSquare,
      badge: 3,
    },
    { name: "Bookmarks", href: "/community/bookmarks", icon: Bookmark },
  ];

  const activityLinks = [
    { name: "Post", href: "/community/post", icon: PanelsTopLeft },
  ];

  return (
    <aside className="w-60 shrink-0 border-r border-slate-200/80 bg-[#F4F8FB] px-4 py-6 hidden lg:block">
      {/* COMMUNITY SECTION */}
      <div className="mb-8">
        <p className="px-3 mb-2 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
          Community
        </p>
        <nav className="space-y-1">
          {communityLinks.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.name;
            return (
              <Link
                href={item.href}
                key={item.name}
                onClick={() => onSelectNav(item.name)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#E1ECF2] text-[#14434A] font-semibold"
                    : "text-slate-600 hover:bg-slate-200/50 hover:text-slate-900"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-4 h-4 stroke-2" />
                  {item.name}
                </span>
                {item.badge && (
                  <span className="inline-flex items-center justify-center w-5 h-5 text-[11px] font-semibold text-[#14434A] bg-[#D9E8F0] rounded-full">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* YOUR ACTIVITY SECTION */}
      <div>
        <p className="px-3 mb-2 text-xs font-bold text-slate-800">
          Your Activity
        </p>
        <nav className="space-y-1">
          {activityLinks.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.name;
            return (
              <Link
                href={item.href}
                key={item.name}
                onClick={() => onSelectNav(item.name)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#E1ECF2] text-[#14434A] font-semibold"
                    : "text-slate-600 hover:bg-slate-200/50 hover:text-slate-900"
                }`}
              >
                <Icon className="w-4 h-4 stroke-2" />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
