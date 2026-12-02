import { GraduationCap } from "lucide-react";

const Loading = () => {
  return (
    <div
      className="flex min-h-[75vh]  w-full items-center justify-center p-8"
      role="status"
      aria-live="polite"
      aria-label="Loading content"
    >
      <div className="flex flex-col items-center text-center">
        {/* Large Dual-Ring Brand Emblem Spinner */}
        <div className="relative flex h-24 w-24 items-center justify-center">
          {/* Outer Navy Ring */}
          <div className="absolute inset-0 animate-spin rounded-full border-4 border-[#DCE8F8] border-t-[#17344D] dark:border-slate-700/80 dark:border-t-[#8BBBC8]" />

          {/* Inner Counter-Spinning Gold Accent Ring */}
          <div className="absolute inset-2 animate-[spin_1.6s_linear_infinite_reverse] rounded-full border-[3px] border-transparent border-b-[#D8B467]" />

          {/* Center Graduation Cap Icon */}
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF2FB] text-[#17344D] dark:bg-slate-800 dark:text-[#E2C275]">
            <GraduationCap className="h-6 w-6" />
          </div>
        </div>

        {/* Status Copy */}
        <div className="mt-6 space-y-1.5">
          <span className="inline-block text-xs font-extrabold selection:bg-[#E2C275]/30 uppercase tracking-[0.22em] text-[#315D70] dark:text-[#8BBBC8]">
            Global Students
          </span>

          <h2 className="text-lg font-extrabold tracking-tight text-[#17344D] dark:text-slate-100">
            Loading your workspace
          </h2>

          <p className="text-sm leading-relaxed text-[#647B91] dark:text-slate-400">
            Preparing your learning experience...
          </p>
        </div>

        {/* Gold & Navy Progress Dots */}
        <div className="mt-6 flex items-center gap-2" aria-hidden="true">
          <span className="h-2 w-2 animate-bounce rounded-full bg-[#17344D] [animation-delay:-300ms] dark:bg-[#8BBBC8]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-[#D8B467] [animation-delay:-150ms]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-[#315D70] dark:bg-[#8BBBC8]" />
        </div>
      </div>
    </div>
  );
};

export default Loading;
