import { Dancing_Script } from "next/font/google";

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

interface FloatingCalloutProps {
  dream: string;
  focus: string;
}

const FloatingCallout = ({ dream, focus }: FloatingCalloutProps) => {
  return (
    <div className="relative flex  lg:col-span-6 items-start justify-center lg:justify-start">
  <div className="-ml-30 lg:-mt-8 -rotate-6 select-none">
    <p
      className={`${dancingScript.className} text-3xl sm:text-4xl font-extrabold leading-snug text-[#0B224B]`}
    >
     {dream}
      <br />
      {focus}
    </p>

    <svg
      width="125"
      height="16"
      viewBox="0 0 135 16"
      fill="none"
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