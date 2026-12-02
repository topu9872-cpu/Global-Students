"use client";

import { useEffect } from "react";
import { AlertTriangle, RotateCcw, Home, GraduationCap } from "lucide-react";
import Link from "next/link";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

const GlobalError = ({ error, reset }: GlobalErrorProps) => {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body className="m-0 bg-[#F5F9FE] text-[#17344D] antialiased dark:bg-[#0B1726] dark:text-slate-100">
        <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-linear-to-b from-[#EAF2FB] via-[#F5F9FE] to-[#FFFFFF] px-5 py-16 dark:from-[#0B1726] dark:via-[#0F2035] dark:to-[#0B1726]">
          {/* Soft Watercolor Ambient Glows */}
          <div className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-[#DCE8F8]/80 blur-3xl dark:bg-[#1E3A5F]/30" />
          <div className="pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-[#E6C77A]/25 blur-3xl dark:bg-[#D8B467]/10" />

          <div className="relative z-10 mx-auto w-full max-w-xl text-center">
            {/* Top Status Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-[#DCE8F8]/80 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#17344D] shadow-2xs backdrop-blur-md dark:border-slate-700/70 dark:bg-slate-800/70 dark:text-[#8BBBC8]">
              <AlertTriangle className="h-3.5 w-3.5 text-[#C59B36] dark:text-[#E2C275]" />
              <span>Unexpected Error</span>
            </div>

            {/* Large Centered Brand Alert Emblem */}
            <div className="relative mt-8 flex justify-center">
              <div className="relative flex h-24 w-24 items-center justify-center">
                <div className="absolute inset-0 rounded-full border-[3px] border-[#DCE8F8] dark:border-slate-700" />
                <div className="absolute inset-2 rounded-full border-2 border-dashed border-[#D8B467]" />
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EAF2FB] text-[#17344D] dark:bg-slate-800/80 dark:text-[#E2C275]">
                  <GraduationCap className="h-7 w-7" />
                </div>
              </div>
            </div>

            {/* Main Copy */}
            <div className="mt-6 space-y-3">
              <h1 className="text-3xl font-extrabold tracking-tight text-[#17344D] dark:text-slate-100 sm:text-4xl">
                Something went{" "}
                <span className="underline decoration-[#D8B467] decoration-4 underline-offset-4">
                  wrong
                </span>
              </h1>

              <p className="mx-auto max-w-md text-sm leading-relaxed text-[#5A7186] dark:text-slate-400 sm:text-base">
                We encountered an unexpected issue while loading the
                application. Try refreshing the page or head back to the home
                screen.
              </p>

              {error.digest && (
                <p className="pt-1 font-mono text-xs text-[#7D92A6] dark:text-slate-500">
                  Error ID: {error.digest}
                </p>
              )}
            </div>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => reset()}
                className="group inline-flex h-11 cursor-pointer items-center gap-2.5 rounded-full bg-[#17344D] px-7 text-sm font-bold text-white shadow-[0_8px_20px_rgba(23,52,77,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#254B5D] dark:bg-[#315D70] dark:hover:bg-[#3D7289]"
              >
                <RotateCcw className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-45" />
                <span>Try Again</span>
              </button>

              <Link
                href="/"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-slate-200/90 bg-white/85 px-6 text-sm font-semibold text-[#17344D] shadow-2xs backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#315D70]/40 hover:bg-white dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <Home className="h-4 w-4 text-[#315D70] dark:text-[#E2C275]" />
                <span>Back to Home</span>
              </Link>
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
      </body>
    </html>
  );
};

export default GlobalError;
