import Link from "next/link";
import {
  ArrowRight,
  Compass,
  BookOpen,
  Sparkles,
  GraduationCap,
} from "lucide-react";

const QUICK_LINKS = [
  { label: "Study Guides", href: "/resources", icon: BookOpen },
  { label: "Student Plans", href: "/pricing", icon: Sparkles },
];

const NotFound = () => {
  return (
    <main className="relative flex min-h-[82vh] w-full items-center justify-center overflow-hidden bg-linear-to-b from-[#EAF2FB] via-[#F5F9FE] to-[#FFFFFF] px-5 py-16 dark:from-[#0B1726] dark:via-[#0F2035] dark:to-[#0B1726]">
      {/* Soft Watercolor Ambient Glows */}
      <div className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-[#DCE8F8]/80 blur-3xl dark:bg-[#1E3A5F]/30" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-[#E6C77A]/25 blur-3xl dark:bg-[#D8B467]/10" />

      <div className="relative z-10 mx-auto w-full max-w-xl text-center">
        {/* Top Status Pill */}
        <div className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-[#DCE8F8]/80 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#17344D] shadow-2xs backdrop-blur-md dark:border-slate-700/70 dark:bg-slate-800/70 dark:text-[#8BBBC8]">
          <Compass className="h-3.5 w-3.5 text-[#315D70] dark:text-[#E2C275]" />
          <span>Error 404 • Page Not Found</span>
        </div>

        {/* Sculpted 404 Display with Floating Graduation Cap */}
        <div className="relative mt-4 select-none">
          <h1 className="bg-linear-to-b from-[#17344D]/25 via-[#315D70]/15 to-transparent bg-clip-text text-[125px] font-black leading-none tracking-[-0.07em] text-transparent dark:from-slate-400/25 dark:via-slate-600/15 sm:text-[175px]">
            404
          </h1>

          {/* Floating Center Emblem */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="flex h-16 w-16 -rotate-6 items-center justify-center rounded-2xl border border-white bg-white/90 shadow-[0_12px_30px_rgba(23,52,77,0.12)] backdrop-blur-md dark:border-slate-700 dark:bg-slate-800/90">
              <GraduationCap className="h-8 w-8 text-[#17344D] dark:text-[#E2C275]" />
            </div>
          </div>
        </div>

        {/* Main Copy */}
        <div className="-mt-3 space-y-3">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#17344D] dark:text-slate-100 sm:text-4xl">
            Looks like you took a{" "}
            <span className="underline decoration-[#D8B467] decoration-4 underline-offset-4">
              wrong turn
            </span>
          </h2>

          <p className="mx-auto max-w-md text-sm leading-relaxed text-[#5A7186] dark:text-slate-400 sm:text-base">
            The page you&apos;re looking for may have moved or no longer exists.
            Let&apos;s get you back on track with your learning journey.
          </p>
        </div>

        {/* Primary & Secondary Actions */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="group inline-flex h-11 items-center gap-2.5 rounded-full bg-[#17344D] px-7 text-sm font-bold text-white shadow-[0_8px_20px_rgba(23,52,77,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#254B5D] dark:bg-[#315D70] dark:hover:bg-[#3D7289]"
          >
            <span>Back to Home</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>

          {QUICK_LINKS.map(({ label, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-slate-200/90 bg-white/85 px-5 text-sm font-semibold text-[#17344D] shadow-2xs backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#315D70]/40 hover:bg-white dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Icon className="h-4 w-4 text-[#315D70] dark:text-[#E2C275]" />
              <span>{label}</span>
            </Link>
          ))}
        </div>

        {/* Brand Footer Line */}
        <div className="mt-14 flex items-center justify-center gap-2 text-xs font-semibold tracking-wide text-[#7D92A6] dark:text-slate-500">
          <span className="h-1.5 w-1.5 rounded-full bg-[#D8B467]" />
          <span>Global Students</span>
          <span className="mx-1">·</span>
          <span>One Platform. Every Student Need.</span>
        </div>
      </div>
    </main>
  );
};

export default NotFound;