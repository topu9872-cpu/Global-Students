"use client";

import { useEffect, useState, type FocusEvent } from "react";
import { ArrowRight, ChevronRight, Clock, GraduationCap } from "lucide-react";
import Link from "next/link";
import { stats } from "./DashboardSidebarLink";

const advertisements = [
  {
    title: "Find your next learning opportunity",
    description:
      "Explore scholarships, internships, and resources for students.",
    linkText: "Explore opportunities",
    href: "/resources",
  },
  {
    title: "Make a plan for your goals",
    description: "Build a study plan and keep your learning on track.",
    linkText: "Create a study plan",
    href: "/create-plan",
  },
  {
    title: "Discover resources for your studies",
    description: "Find helpful materials to support your academic journey.",
    linkText: "Browse resources",
    href: "/resources",
  },
];

const StatsColumn = () => {
  const [activeAdvertisement, setActiveAdvertisement] = useState(0);
  const [isAdvertisementHovered, setIsAdvertisementHovered] = useState(false);
  const [isAdvertisementFocused, setIsAdvertisementFocused] = useState(false);

  const isAdvertisementPaused =
    isAdvertisementHovered || isAdvertisementFocused;

  useEffect(() => {
    if (isAdvertisementPaused) return;

    const intervalId = window.setInterval(() => {
      setActiveAdvertisement(
        (current) => (current + 1) % advertisements.length,
      );
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [isAdvertisementPaused]);

  const resumeAdvertisementRotation = (event: FocusEvent<HTMLElement>) => {
    const nextTarget = event.relatedTarget;

    if (
      !(nextTarget instanceof Node) ||
      !event.currentTarget.contains(nextTarget)
    ) {
      setIsAdvertisementFocused(false);
    }
  };

  const advertisement = advertisements[activeAdvertisement];
  const scrollBars = [15, 25, 40, 55, 72, 88, 100];

  return (
    <aside className="flex w-full min-w-0 flex-col gap-3 lg:sticky lg:top-4 lg:max-h-[calc(100vh-2rem)] lg:overflow-y-auto lg:overscroll-contain lg:pr-1">
      {/* Scrolling Time */}

      <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-(--border-color) bg-(--card-bg) p-3 sm:p-4 shadow-2xs">
        <div className="flex items-center gap-2">
          <Clock size={16} className="shrink-0 text-(--accent-color)" />
          <h3 className="text-sm font-bold text-(--text-primary)">
            Today's Scrolling Time
          </h3>
        </div>

        <div className="mt-4 flex min-w-0 items-end justify-between gap-3">
          <div className="min-w-0">
            <p className="text-2xl font-extrabold tracking-tight text-(--text-primary)">
              1h 24m
            </p>
            <p className="mt-1 text-xs font-semibold text-(--accent-color)">
              ↑ +18 min
            </p>
            <p className="text-[11px] text-(--text-secondary)">
              than yesterday
            </p>
          </div>

          <div className="flex h-14 min-w-0 flex-1 items-end justify-end gap-1 overflow-hidden sm:h-16">
            {scrollBars.map((height, i) => (
              <div
                key={i}
                style={{ height: `${height}%` }}
                className="min-w-1 max-w-2 flex-1 rounded-t-sm bg-(--accent-color)/80"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Dashboard Statistics */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
        {stats.map((stat) => (
          <Link
            href={stat.href}
            key={stat.id}
            className="group flex min-h-16 min-w-0 items-center justify-between gap-2 rounded-xl border border-(--border-color) bg-(--card-bg) p-3 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-(--accent-color)/40 hover:bg-(--accent-soft) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-color)"
          >
            <div className="flex min-w-0 items-center gap-2">
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${stat.accentColor}`}
              >
                <stat.icon className="h-4 w-4" />
              </div>

              <div className="min-w-0">
                <p className="truncate text-(length:--font-size-9) font-semibold text-(--text-secondary)">
                  {stat.label}
                </p>

                <p className="mt-0.5 text-base font-bold leading-tight text-(--text-primary)">
                  {stat.value}
                </p>

                <p className="mt-0.5 truncate text-(length:--font-size-9) font-semibold text-(--accent-color)">
                  {stat.trend}
                </p>
              </div>
            </div>

            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-(--border-color) text-(--text-secondary) transition-colors group-hover:border-(--accent-color) group-hover:text-(--accent-color)">
              <ChevronRight className="h-4 w-4" />
            </div>
          </Link>
        ))}
      </div>

      {/* Featured Advertisement */}
      <article
        aria-label="Featured learning promotions"
        className="relative flex min-h-36 flex-col justify-between overflow-hidden rounded-xl border border-(--border-color) bg-(--card-bg) p-3 shadow-2xs sm:col-span-2 lg:col-span-1"
        onBlur={resumeAdvertisementRotation}
        onFocus={() => setIsAdvertisementFocused(true)}
        onMouseEnter={() => setIsAdvertisementHovered(true)}
        onMouseLeave={() => setIsAdvertisementHovered(false)}
      >
        <div className="flex items-center justify-between">
          <span className="text-(length:--font-size-9) font-bold uppercase tracking-[0.14em] text-(--text-secondary)">
            Featured · {activeAdvertisement + 1} of {advertisements.length}
          </span>

          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-(--accent-soft) text-(--accent-color)">
            <GraduationCap className="h-4 w-4" />
          </div>
        </div>

        <div
          key={activeAdvertisement}
          className="mt-3 motion-safe:animate-[ad-content-enter_450ms_cubic-bezier(0.22,1,0.36,1)_both]"
        >
          <h3 className="text-xs font-bold leading-tight text-(--text-primary)">
            {advertisement.title}
          </h3>

          <p className="mt-1 text-(length:--font-size-9) leading-relaxed text-(--text-secondary)">
            {advertisement.description}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2">
          <Link
            key={activeAdvertisement}
            href={advertisement.href}
            className="inline-flex min-w-0 items-center gap-1 truncate text-(length:--font-size-9) font-semibold text-(--accent-color) hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-color) motion-safe:animate-[ad-content-enter_450ms_cubic-bezier(0.22,1,0.36,1)_both]"
          >
            {advertisement.linkText}
            <ArrowRight className="h-3 w-3 shrink-0" />
          </Link>

          <div
            aria-label="Choose featured promotion"
            className="flex shrink-0 items-center gap-1"
          >
            {advertisements.map((item, index) => (
              <button
                key={item.title}
                type="button"
                aria-label={`Show promotion ${index + 1}`}
                aria-pressed={index === activeAdvertisement}
                onClick={() => setActiveAdvertisement(index)}
                className={`h-1.5 rounded-full transition-all ${
                  index === activeAdvertisement
                    ? "w-4 bg-(--accent-color)"
                    : "w-1.5 bg-(--border-color)"
                }`}
              />
            ))}
          </div>
        </div>
      </article>
    </aside>
  );
};

export default StatsColumn;
