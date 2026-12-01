import dynamic, { type DynamicOptions } from "next/dynamic";
import type { ComponentType } from "react";
import { GraduationCap } from "lucide-react";

interface LazyLoaderOptions<T extends object> {
  ssr?: DynamicOptions<T>["ssr"];
  minHeight?: string;
  label?: string;
}

export const LazyLoader = <T extends object>(
  loader: () => Promise<{ default: ComponentType<T> }>,
  options?: LazyLoaderOptions<T>,
) => {
  const {
    ssr = true,
    minHeight = "min-h-[320px]",
    label = "Loading",
  } = options ?? {};

  return dynamic(loader, {
    ssr,
    loading: () => (
      <div
        className={`flex ${minHeight} w-full items-center justify-center p-8`}
        role="status"
        aria-live="polite"
        aria-label={label}
      >
        <div className="flex flex-col items-center gap-5 text-center">
          {/* Large Dual-Ring Brand Spinner */}
          <div className="relative flex h-20 w-20 items-center justify-center">
            <div className="absolute inset-0 animate-spin rounded-full border-4 border-[#DCE8F8] border-t-[#17344D] dark:border-slate-700 dark:border-t-[#8BBBC8]" />
            <div className="absolute inset-2 animate-[spin_1.6s_linear_infinite_reverse] rounded-full border-[3px] border-transparent border-b-[#D8B467]" />
            <GraduationCap className="h-7 w-7 text-[#17344D] dark:text-[#E2C275]" />
          </div>

          {/* Loading Text */}
          <div className="space-y-1">
            <p className="text-base font-extrabold tracking-tight text-[#17344D] dark:text-slate-100">
              {label}
            </p>
            <p className="text-sm text-[#647B91] dark:text-slate-400">
              Preparing your experience...
            </p>
          </div>

          {/* Navy & Gold Progress Dots */}
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#17344D] dark:bg-[#8BBBC8]" />
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#D8B467] [animation-delay:150ms]" />
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#315D70] [animation-delay:300ms] dark:bg-[#8BBBC8]" />
          </div>
        </div>
      </div>
    ),
  });
};