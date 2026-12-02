import { Dancing_Script } from "next/font/google";

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

interface FloatingCalloutProps {
  dream: string;
  focus: string;
  compact?: boolean;
}

const FloatingCallout = ({
  dream,
  focus,
  compact = false,
}: FloatingCalloutProps) => {
  return (
    <div
      className={`
        relative flex w-full
        items-center justify-center
        lg:col-span-6
        lg:items-start lg:justify-start
        px-4 sm:px-6 md:px-8
        ${compact ? "sm:justify-start" : ""}
      `}
    >
      <div
        className={`
          select-none
          -rotate-6
          text-center
          lg:text-left
          ${
            compact
              ? "rounded-lg border border-white/70 bg-white/75 px-2 py-1 shadow-sm backdrop-blur-sm sm:text-left"
              : "lg:ml-4 xl:ml-8 2xl:ml-12 lg:-mt-8"
          }
        `}
      >
        <p
          className={`
            ${dancingScript.className}
            font-bold
            leading-tight
            text-[#0B224B]
            ${
              compact
                ? "text-base sm:text-lg md:text-xl"
                : "text-xl sm:text-2xl md:text-3xl lg:text-3xl xl:text-4xl 2xl:text-5xl"
            }
          `}
        >
          {dream}
          <br />
          {focus}
        </p>

        <svg
          className={`mt-1 h-auto ${
            compact
              ? "w-20 sm:w-24 md:w-28"
              : "w-24 sm:w-28 md:w-32 lg:w-32 xl:w-36"
          }`}
          viewBox="0 0 135 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M2 12C40 3 95 2 133 9"
            stroke="#FBBF24"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
};

export default FloatingCallout;
