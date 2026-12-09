
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Building2,
  BookOpen,
  BriefcaseBusiness,
  Wallet,
  FileText,
  Activity,
  Settings,
  Menu,
  X,
} from "lucide-react";

export const NAVIGATION_ITEMS = [
  { name: "Overview", icon: LayoutDashboard, href: "/admin" },
  { name: "Users", icon: Users, href: "/admin/users" },
  { name: "Institutions", icon: Building2, href: "/admin/institutions" },
  { name: "Learning Resources", icon: BookOpen, href: "/admin/resources" },
  { name: "Opportunities", icon: BriefcaseBusiness, href: "/admin/opportunities" },
  { name: "Subscriptions", icon: Wallet, href: "/admin/subscriptions" },
  { name: "Reports", icon: FileText, href: "/admin/reports" },
  { name: "System Monitoring", icon: Activity, href: "/admin/monitoring" },
] as const;

export function Sidebar() {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/admin") return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <>
      {/* Mobile Top Bar */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 lg:hidden">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(true)}
            className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100"
            aria-label="Open menu"
            aria-expanded={sidebarOpen}
          >
            <Menu size={22} />
          </button>

          <span className="font-bold text-[#073B3A]">
            Global Students
          </span>
        </div>

        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C8E5DE] text-xs font-bold text-[#073B3A]">
          A
        </div>
      </header>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <button
          onClick={closeSidebar}
          className="fixed inset-0 z-40 cursor-default bg-black/30 backdrop-blur-[1px] lg:hidden"
          aria-label="Close sidebar overlay"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-[#073B3A] text-white transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <div>
            <h1 className="text-xl font-bold tracking-tight">
              Global Students
            </h1>
            <p className="mt-1 text-[10px] uppercase tracking-[2px] text-teal-200">
              Administration
            </p>
          </div>

          <button
            onClick={closeSidebar}
            className="rounded-lg p-1 text-teal-200 transition hover:bg-white/10 lg:hidden"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-4 py-6">
          <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[2px] text-teal-200/60">
            Main Menu
          </p>

          <div className="space-y-1">
            {NAVIGATION_ITEMS.map(({ name, icon: Icon, href }) => {
              const active = isActive(href);

              return (
                <Link
                  key={name}
                  href={href}
                  onClick={closeSidebar}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                    active
                      ? "bg-white font-semibold text-[#073B3A] shadow-sm"
                      : "text-teal-50/75 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon size={18} />
                  <span>{name}</span>
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Bottom Section */}
        <div className="border-t border-white/10 p-4">
          <Link
            href="/admin/settings"
            onClick={closeSidebar}
            aria-current={isActive("/admin/settings") ? "page" : undefined}
            className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
              isActive("/admin/settings")
                ? "bg-white font-semibold text-[#073B3A]"
                : "text-teal-50/75 hover:bg-white/10 hover:text-white"
            }`}
          >
            <Settings size={18} />
            Settings
          </Link>

          {/* Admin Profile */}
          <div className="mt-4 flex items-center gap-3 rounded-xl bg-white/10 p-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#C8E5DE] font-bold text-[#073B3A]">
              A
            </div>

            <div className="overflow-hidden">
              <p className="truncate text-sm font-semibold">
                Platform Admin
              </p>
              <p className="truncate text-xs text-teal-100/60">
                Super Admin
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
