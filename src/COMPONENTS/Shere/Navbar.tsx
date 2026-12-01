// components/Navbar.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Search, Bell, Menu, X } from "lucide-react";

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: "Home", href: "/" },

  { label: "Pricing", href: "/pricing" },
  {
    label: "Resources",
    href: "/resources",
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [activeTab, setActiveTab] = useState<string>("Home");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const currentActiveTab =
    navItems.find((item) =>
      item.href === "/"
        ? pathname === "/"
        : pathname === item.href || pathname.startsWith(`${item.href}/`),
    )?.label ?? activeTab;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    console.log("Searching for:", searchQuery);
  };

  return (
    <header className="w-full relative z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Left: Brand Logo */}
        <Link
          href="/"
          onClick={() => setActiveTab("Home")}
          className="flex items-center gap-3 shrink-0 group"
        >
          {/* Custom Graduation Cap SVG matching the logo */}
          <svg
            width="42"
            height="36"
            viewBox="0 0 48 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="transition-transform duration-200 group-hover:scale-105"
          >
            {/* Cap Top */}
            <path d="M24 3L2 14L24 25L46 14L24 3Z" fill="#0B224B" />
            {/* Cap Base */}
            <path
              d="M11 20.5V29.5C11 32.5 16.8 36 24 36C31.2 36 37 32.5 37 29.5V20.5L24 27L11 20.5Z"
              fill="#102C5E"
            />
            {/* Center Gold Button */}
            <circle cx="24" cy="14" r="2" fill="#FBBF24" />
            {/* Tassel String */}
            <path
              d="M24 14L41 19.5V28"
              stroke="#F59E0B"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Tassel End */}
            <circle cx="41" cy="29.5" r="2.5" fill="#FBBF24" />
          </svg>

          <div className="flex flex-col leading-[1.08] font-bold text-[#0B224B] text-[19px] tracking-tight">
            <span>Global</span>
            <span>Students</span>
          </div>
        </Link>

        <input

          id="mobile-menu-toggle"
          type="checkbox"
          aria-label="Toggle navigation menu"
          aria-controls="primary-navigation"
          className="peer sr-only"
        />
        <nav
          id="primary-navigation"
          className="fixed inset-x-3 top-22 z-50 hidden max-h-[calc(100vh-6.5rem)]
          flex-col gap-2 overflow-y-auto rounded-2xl border border-blue-100 bg-white/95
           p-3 shadow-[0_20px_45px_-15px_rgba(11,34,75,0.28)] backdrop-blur-md peer-checked:flex sm:inset-x-auto
            sm:w-80 lg:static lg:z-auto lg:flex lg:max-h-none lg:flex-1 lg:flex-row lg:items-center lg:justify-between
             lg:gap-0 lg:overflow-visible lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none"
        >
          <div className="flex flex-col space-y-1 mx-0 lg:mx-auto lg:h-full lg:flex-row lg:items-center lg:space-x-8 lg:space-y-0">
            {navItems.map((item) => {
              const isActive = currentActiveTab === item.label;

              return (
                <div
                  key={item.label}
                  className="relative lg:flex lg:h-full lg:items-center"
                >
                  <div
                    className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm lg:rounded-none lg:px-0 lg:text-[15px] ${
                      isActive
                        ? "bg-blue-50 font-bold text-[#0B224B] lg:bg-transparent"
                        : "font-medium text-[#153263] hover:bg-blue-50 lg:hover:bg-transparent lg:hover:text-[#0B224B]"
                    }`}
                  >
                    <Link
                      href={item.href}
                      onClick={() => {
                        setActiveTab(item.label);
                      }}
                      className="flex min-w-0 flex-1 items-center gap-1.5 lg:relative lg:py-2"
                    >
                      <span>{item.label}</span>

                      {isActive && (
                        <span className="absolute bottom-0 left-0 right-0 hidden h-[2.5px] rounded-full bg-[#1859B8] lg:block" />
                      )}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <form
            onSubmit={handleSearch}
            className="relative lg:ml-6 lg:shrink-0"
          >
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#153263] lg:left-4" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search anything..."
              className="h-10 w-full rounded-full border border-white/80 bg-blue-50/70 pl-10 pr-4 text-sm text-[#0B224B] shadow-sm placeholder-[#6B82A6] focus:outline-none focus:ring-2 focus:ring-[#1859B8]/40 transition-all lg:w-64 lg:bg-white"
            />
          </form>
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <button
            type="button"
            aria-label="Notifications"
            className="relative p-2 text-[#0B224B] hover:bg-white/40 rounded-full transition-colors"
          >
            <Bell className="w-5 h-5 fill-[#0B224B] text-[#0B224B]" />
          </button>

          {/* User Profile Avatar */}
          <button
            type="button"
            aria-label="User Profile"
            className="w-10 h-10 rounded-full overflow-hidden border-2 border-white/80 shadow-sm shrink-0 hover:ring-2 hover:ring-[#1859B8]/50 transition-all"
          >
            <Image
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
              alt="User avatar"
              width={40}
              height={40}
              sizes="40px"
              className="w-full h-full object-cover"
            />
          </button>
        </div>

        <label
          htmlFor="mobile-menu-toggle"
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-[#0B224B] hover:bg-white/40 peer-focus-visible:ring-2 peer-focus-visible:ring-[#1859B8]/50 lg:hidden"
        >
          <Menu className="h-6 w-6 peer-checked:hidden" />
          <X className="hidden h-6 w-6 peer-checked:block" />
          <span className="sr-only">Toggle navigation menu</span>
        </label>
      </div>
    </header>
  );
}
