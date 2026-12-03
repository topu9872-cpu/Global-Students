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
      className="flex size-10 shrink-0 items-center justify-center rounded-full border border-(--border-color) bg-(--card-bg) text-(--text-secondary) shadow-sm transition hover:-translate-x-0.5 hover:text-(--accent-color) sm:size-11"
    >
      <ArrowLeft className="size-4 sm:size-5" />
    </button>
  );
};

export default OneByOneBack;