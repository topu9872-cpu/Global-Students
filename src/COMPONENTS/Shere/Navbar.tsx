// components/Navbar.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Bell, ChevronDown, Menu, X } from "lucide-react";

interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
  dropdownItems?: { label: string; href: string }[];
}

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Features",
    href: "/features",
  },
  { label: "Pricing", href: "/pricing" },
  {
    label: "Resources",
    href: "/resources",
    hasDropdown: true,
    dropdownItems: [
      { label: "Documentation", href: "/resources/docs" },
      { label: "Study Guides", href: "/resources/guides" },
      { label: "Help Center", href: "/resources/help" },
    ],
  },
];

export default function Navbar() {
  const [activeTab, setActiveTab] = useState<string>("Home");
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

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

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8 h-full">
          {navItems.map((item) => {
            const isActive = activeTab === item.label;

            return (
              <div
                key={item.label}
                className="relative h-full flex items-center"
                onMouseEnter={() =>
                  item.hasDropdown && setOpenDropdown(item.label)
                }
                onMouseLeave={() => item.hasDropdown && setOpenDropdown(null)}
              >
                <Link
                  href={item.href}
                  onClick={() => setActiveTab(item.label)}
                  className={`relative flex items-center gap-1.5 py-2 text-[15px] transition-colors ${
                    isActive
                      ? "font-bold text-[#0B224B]"
                      : "font-medium text-[#153263] hover:text-[#0B224B]"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.hasDropdown && (
                    <ChevronDown
                      className={`w-4 h-4 stroke-[2.5] transition-transform duration-200 ${
                        openDropdown === item.label ? "rotate-180" : ""
                      }`}
                    />
                  )}

                  {/* Active Underline Indicator */}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#1859B8] rounded-full" />
                  )}
                </Link>

                {/* Dropdown Menu */}
                {item.hasDropdown && openDropdown === item.label && (
                  <div className="absolute top-[75%] left-0 w-48 bg-white rounded-xl shadow-lg border border-blue-100 py-2 z-50">
                    {item.dropdownItems?.map((subItem) => (
                      <Link
                        key={subItem.label}
                        href={subItem.href}
                        onClick={() => {
                          setActiveTab(item.label);
                          setOpenDropdown(null);
                        }}
                        className="block px-4 py-2 text-sm text-[#153263] hover:bg-blue-50 hover:text-[#0B224B] transition-colors"
                      >
                        {subItem.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Right: Search Bar, Notification Bell, User Avatar */}
        <div className="hidden sm:flex items-center gap-4">
          {/* Pill Search Input */}
          <form onSubmit={handleSearch} className="relative">
            <Search className="w-4 h-4 text-[#153263] stroke-[2.2] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search anything..."
              className="w-56 lg:w-64 h-10 pl-10 pr-4 rounded-full bg-white text-sm text-[#0B224B] placeholder-[#6B82A6] shadow-sm border border-white/80 focus:outline-none focus:ring-2 focus:ring-[#1859B8]/40 transition-all"
            />
          </form>

          {/* Notification Bell */}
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
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
              alt="User avatar"
              className="w-full h-full object-cover"
            />
          </button>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg text-[#0B224B] hover:bg-white/40"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-blue-100 px-4 pt-3 pb-5 space-y-3">
          <form onSubmit={handleSearch} className="relative">
            <Search className="w-4 h-4 text-[#153263] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search anything..."
              className="w-full h-10 pl-10 pr-4 rounded-full bg-blue-50/70 text-sm text-[#0B224B] placeholder-[#6B82A6] focus:outline-none"
            />
          </form>

          <div className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => {
                  setActiveTab(item.label);
                  setMobileMenuOpen(false);
                }}
                className={`px-3 py-2 rounded-lg text-sm flex items-center justify-between ${
                  activeTab === item.label
                    ? "bg-blue-50 font-bold text-[#0B224B]"
                    : "font-medium text-[#153263]"
                }`}
              >
                <span>{item.label}</span>
                {item.hasDropdown && <ChevronDown className="w-4 h-4" />}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
