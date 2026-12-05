import React from "react";
import { Award, Landmark, Star, Globe } from "lucide-react";
import type { CertificateVariant } from "./Dashboard_Types.ts/Certificates";

interface CertificateThumbnailProps {
  variant: CertificateVariant;
  label: string;
}

export const CertificateThumbnail: React.FC<CertificateThumbnailProps> = ({
  variant,
  label,
}) => {
  const isPartner = variant === "partner";

  return (
    <div
      className={`relative w-36 sm:w-40 h-28 rounded-xl p-1.5 shrink-0 overflow-hidden select-none shadow-xs border ${
        isPartner
          ? "bg-linear-to-br from-(--accent-soft) via-(--card-bg) to-amber-100 border-(--border-color)"
          : "bg-linear-to-br from-(--accent-color) via-(--card-bg) to-[#F4B43A] border-(--border-color)"
      }`}
    >
      {/* Decorative corner accents */}
      {!isPartner && (
        <>
          <div className="absolute -top-3 -left-3 w-10 h-10 bg-(--accent-color) rotate-45" />
          <div className="absolute -bottom-3 -right-3 w-10 h-10 bg-[#F4B43A] rotate-45" />
        </>
      )}

      {/* Inner Certificate Paper */}
      <div className="relative z-10 w-full h-full bg-(--card-bg) rounded-lg border border-(--border-color) flex flex-col items-center justify-between py-2 px-2 text-center shadow-2xs">
        {/* Mini Logo Header */}
        <div className="flex items-center gap-1">
          <div className="w-3.5 h-3.5 rounded-full bg-(--accent-color) flex items-center justify-center text-white">
            <Globe className="w-2.5 h-2.5" />
          </div>
          <span className="text-[7px] font-bold leading-none text-(--text-primary) text-left">
            Global
            <br />
            Students
          </span>
        </div>

        {/* Certificate Title */}
        <p className="text-[9.5px] font-bold text-(--text-primary) leading-tight line-clamp-2 px-1">
          {label}
        </p>

        {/* Bottom Emblem */}
        <div className="flex items-center justify-center">
          {variant === "course" && (
            <div className="w-6 h-6 rounded-full bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-600">
              <Award className="w-4 h-4 fill-amber-400 text-amber-600" />
            </div>
          )}
          {variant === "partner" && (
            <div className="w-7 h-6 flex items-center justify-center text-(--text-secondary)">
              <Landmark className="w-5 h-5 stroke-[1.75]" />
            </div>
          )}
          {variant === "academic" && (
            <div className="w-6 h-6 rounded-full bg-amber-100 border border-amber-400 flex items-center justify-center text-amber-600">
              <Award className="w-4 h-4 fill-amber-500 text-amber-700" />
            </div>
          )}
          {variant === "achievement" && (
            <div className="w-6 h-6 flex items-center justify-center">
              <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
