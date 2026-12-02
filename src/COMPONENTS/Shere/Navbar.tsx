// components/Navbar.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Search, Bell, Menu, X } from "lucide-react";
import Global_Cap from "./Global_Cap";

interface NavItem {
  label: string;
  href: string;
}

export const user = {
  name: "name",
  image:
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    email:'exaple@gmail.com'
};

const navItems: NavItem[] = [
  { label: "Home", href: "/" },

  { label: "Pricing", href: "/pricing" },
  {
    label: "Resources",
    href: "/resources",
  },
  ...(user && [
    {
      label: "Dashboard",
      href: "/dashboard",
    },
  ]),
];

const Navbar = () => {
  const pathname = usePathname();
  const [searchQuery, setSearchQuery] = useState<string>("");

  const currentActiveTab =
    navItems.find((item) =>
      item.href === "/"
        ? pathname === "/"
        : pathname === item.href || pathname.startsWith(`${item.href}/`),
    )?.label ?? "Home";

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    console.log("Searching for:", searchQuery);
  };

  return (
    <header className="w-full relative z-50">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 px-4 py-3 sm:grid-cols-[minmax(0,1fr)_minmax(13rem,16rem)_auto] sm:px-6 xl:flex xl:h-20 xl:gap-4 xl:py-0">
        {/* Left: Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 shrink-0 group"
        >
          {/* Custom Graduation Cap SVG matching the logo */}

          <Global_Cap />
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
          aria-label="Primary navigation"
          className="fixed inset-x-3 top-28 z-50 hidden max-h-[calc(100vh-8rem)]
          flex-col gap-2 overflow-y-auto rounded-2xl border border-blue-100 bg-white/95
          p-3 shadow-[0_20px_45px_-15px_rgba(11,34,75,0.28)] backdrop-blur-md
          peer-checked:flex sm:inset-x-auto sm:left-auto sm:right-6 sm:top-20 sm:w-80
          xl:static xl:z-auto xl:flex xl:max-h-none xl:flex-1 xl:flex-row xl:items-center
          xl:justify-between xl:gap-0 xl:overflow-visible xl:rounded-none xl:border-0
          xl:bg-transparent xl:p-0 xl:shadow-none xl:backdrop-blur-none"
        >
          <div className="flex flex-col space-y-1 mx-0 xl:mx-auto xl:h-full xl:flex-row xl:items-center xl:space-x-8 xl:space-y-0">
            {navItems.map((item) => {
              const isActive = currentActiveTab === item.label;

              return (
                <div
                  key={item.label}
                  className="relative xl:flex xl:h-full xl:items-center"
                >
                  <div
                    className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm xl:rounded-none xl:px-0 xl:text-[15px] ${
                      isActive
                        ? "bg-blue-50 font-bold text-[#0B224B] xl:bg-transparent"
                        : "font-medium text-[#153263] hover:bg-blue-50 xl:hover:bg-transparent xl:hover:text-[#0B224B]"
                    }`}
                  >
                    <Link
                      href={item.href}
                      className="flex min-w-0 flex-1 items-center gap-1.5 xl:relative xl:py-2"
                    >
                      <span>{item.label}</span>

                      {isActive && (
                        <span className="absolute bottom-0 left-0 right-0 hidden h-[2.5px] rounded-full bg-[#1859B8] xl:block" />
                      )}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </nav>

        {user ? (
          <div className="contents xl:flex xl:items-center">
            <form
              onSubmit={handleSearch}
              className="relative col-span-2 row-start-2 w-full sm:col-span-1 sm:col-start-2 sm:row-start-1 sm:w-full xl:ml-6 xl:w-64 xl:shrink-0"
            >
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#153263] xl:left-4" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search anything..."
                className="h-10 w-full rounded-full border border-white/80 bg-blue-50/70 pl-10 pr-4 text-sm text-[#0B224B] shadow-sm placeholder-[#6B82A6] focus:outline-none focus:ring-2 focus:ring-[#1859B8]/40 transition-all xl:bg-white"
              />
            </form>

            <div className="hidden items-center gap-4 xl:flex">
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
                  src={user?.image}
                  alt={user?.name}
                  width={40}
                  height={40}
                  sizes="40px"
                  className="w-full h-full object-cover"
                />
              </button>
            </div>

          </div>
        ) : (
          <div className="flex items-center gap-3 md:mr-10">
            <Link
              href="/login"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-sky-100/80 bg-white/50 px-6 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-100/60 hover:text-sky-700 hover:shadow-md"
            >
              Login
            </Link>

            <Link
              href="/register"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-sky-100/80 bg-white/50 px-6 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-100/60 hover:text-sky-700 hover:shadow-md"
            >
              Register
            </Link>
          </div>
        )}

        <label
          htmlFor="mobile-menu-toggle"
          className="col-start-2 row-start-1 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#0B224B] hover:bg-white/40 peer-focus-visible:ring-2 peer-focus-visible:ring-[#1859B8]/50 peer-checked:[&>svg:first-child]:hidden peer-checked:[&>svg:nth-child(2)]:block sm:col-start-3 xl:hidden"
        >
          <Menu className="h-6 w-6" />
          <X className="hidden h-6 w-6" />
          <span className="sr-only">Toggle navigation menu</span>
        </label>
      </div>
    </header>
  );
};

export default Navbar;
