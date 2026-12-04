'use client'
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

const OneByOneBack = () => {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.back()}
      aria-label="Go back"
      className="group inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-(--border-color) bg-(--card-bg) py-1 pl-1 pr-3 text-sm font-semibold text-(--text-secondary) shadow-sm transition-all hover:-translate-x-0.5 hover:border-(--accent-color) hover:bg-(--accent-soft) hover:text-(--accent-color) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-color) focus-visible:ring-offset-2"
    >
      <span className="flex size-8 items-center justify-center rounded-full bg-(--accent-soft) text-(--accent-color) transition-colors group-hover:bg-(--card-bg)">
        <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
      </span>
      <span>Back</span>
    </button>
  );
};

export default OneByOneBack;