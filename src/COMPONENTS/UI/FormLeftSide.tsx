import type { ReactNode } from "react";
import Background_Image from "@/COMPONENTS/Shere/Background_Image";
import FloatingCallout from "@/COMPONENTS/Shere/FloatingCallout";
import Global_Cap from "@/COMPONENTS/Shere/Global_Cap";

type FlightPathProps = {
  containerClassName: string;
  svgClassName?: string;
  width?: number;
  height?: number;
};

type FormLeftSideProps = {
  imageUrl: string;
  title: ReactNode;
  description: ReactNode;
  footerItems?: { key: string; content: ReactNode }[];
  flightPath?: FlightPathProps;
  calloutClassName?: string;
  showCallout?: boolean;
  footerItemClassName?: string;
  children?: ReactNode;
};

const FormLeftSide = ({
  imageUrl,
  title,
  description,
  footerItems = [],
  flightPath,
  calloutClassName,
  showCallout = true,
  footerItemClassName = "flex items-center gap-1 px-1",
  children,
}: FormLeftSideProps) => {
  return (
    <div className="relative isolate hidden bg-cover md:col-span-6 md:block">
      <Background_Image
        url={imageUrl}
        cover
        showOverlay={false}
        imagePosition="left center"
      />
      <div className="relative z-10 flex h-full min-h-150 flex-col justify-between p-5 text-[#0B224B] md:p-5 lg:p-8">
        <div>
          <div className="flex">
            <Global_Cap />
            <span className="font-bold leading-tight text-[#0B3558]">
              Global
              <br />
              Students
            </span>
          </div>

          {flightPath && (
            <div className={flightPath.containerClassName}>
              <svg
                className={flightPath.svgClassName}
                width={flightPath.width}
                height={flightPath.height}
                viewBox="0 0 220 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M8 28C48 66 96 76 116 58C128 47 114 33 102 43C90 53 114 78 164 40"
                  stroke="#7BA7D9"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeDasharray="1.5 6.5"
                />
                <g transform="translate(152, 8) ">
                  <path d="M44 8L4 23L19 28L44 8Z" fill="#0B3B60" />
                  <path d="M44 8L24 31L36 39L44 8Z" fill="#082D4A" />
                  <path d="M44 8L19 28L24 31L44 8Z" fill="#165382" />
                  <path d="M19 28L20 37L24 31L19 28Z" fill="#062138" />
                </g>
              </svg>
            </div>
          )}

          <div className="mt-2 space-y-1.5 lg:mt-3">
            <h2 className="text-xl font-extrabold leading-tight tracking-tight sm:text-2xl lg:text-3xl">
              {title}
            </h2>
            <p className="max-w-full text-sm font-medium leading-snug text-[#183C63] sm:text-base">
              {description}
            </p>

            <svg
              className="mt-1 h-auto w-28 sm:w-32 md:w-36 lg:w-40"
              viewBox="0 0 160 35"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3 5 Q80 55 157 5"
                stroke="#FBBF24"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M3 5 Q15 13 28 17 M132 17 Q145 13 157 5"
                stroke="#FBBF24"
                strokeWidth="1"
                strokeLinecap="round"
              />
            </svg>

            {showCallout && (
              <div className={calloutClassName}>
                <FloatingCallout dream="Dream Big..." focus="Learn More!" />
              </div>
            )}
          </div>

          {children}
        </div>

        {footerItems.length > 0 && (
          <div className="grid grid-cols-3 divide-x divide-[#B8CDE2] rounded-2xl border border-white/80 bg-white/85 px-2 py-3 shadow-sm backdrop-blur-sm">
            {footerItems.map((item) => (
              <div key={item.key} className={footerItemClassName}>
                {item.content}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FormLeftSide;
