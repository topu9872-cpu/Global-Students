'use client';

import React, { useState } from 'react';
import {
  Globe,
  GraduationCap,
  Star,
  Calendar,
  UserCheck,
  QrCode,
  Check,
  Link2,
  Copy,
} from 'lucide-react';
import type { Certificate } from './Dashboard_Types.ts/Certificates.Details';
import { FaQrcode } from 'react-icons/fa';

interface CertificateDocumentProps {
  certificate: Certificate;
  verificationUrl: string;
}

export const CertificatesDocument: React.FC<CertificateDocumentProps> = ({
  certificate,
  verificationUrl,
}) => {
  const [copiedMini, setCopiedMini] = useState(false);

  const handleCopyMini = () => {
    navigator.clipboard.writeText(verificationUrl);
    setCopiedMini(true);
    setTimeout(() => setCopiedMini(false), 2000);
  };

  return (
    <div
      id="printable-certificate"
      className="relative bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden select-none"
    >
      {/* Top-Left Blue & Gold Corner Ribbon */}
      <svg
        viewBox="0 0 320 260"
        className="absolute top-0 left-0 w-44 sm:w-64 h-auto pointer-events-none z-0"
        fill="none"
      >
        <path d="M0 0H290C210 35 95 115 0 245V0Z" fill="#0B5ED7" />
        <path
          d="M290 0C215 35 100 115 0 245L0 260C110 130 225 45 315 0H290Z"
          fill="url(#goldTopLeft)"
        />
        <defs>
          <linearGradient id="goldTopLeft" x1="0" y1="0" x2="315" y2="260" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F59E0B" />
            <stop offset="0.5" stopColor="#FDE68A" />
            <stop offset="1" stopColor="#D97706" />
          </linearGradient>
        </defs>
      </svg>

      {/* Top-Right Subtle Blue & Gold Accent */}
      <svg
        viewBox="0 0 260 180"
        className="absolute top-0 right-0 w-36 sm:w-52 h-auto pointer-events-none z-0"
        fill="none"
      >
        <path d="M260 0H50C125 32 195 75 260 155V0Z" fill="#0B5ED7" />
        <path
          d="M50 0C125 32 195 75 260 155V170C188 85 115 40 30 0H50Z"
          fill="#F59E0B"
        />
      </svg>

      {/* Bottom-Left Blue & Gold Corner Ribbon */}
      <svg
        viewBox="0 0 320 220"
        className="absolute bottom-0 left-0 w-44 sm:w-64 h-auto pointer-events-none z-0"
        fill="none"
      >
        <path d="M0 220H285C195 185 95 125 0 15V220Z" fill="#0B5ED7" />
        <path
          d="M285 220C195 185 95 125 0 15V0C105 112 208 176 310 220H285Z"
          fill="#F59E0B"
        />
      </svg>

      {/* Bottom-Right Blue & Gold Wave */}
      <svg
        viewBox="0 0 320 200"
        className="absolute bottom-0 right-0 w-44 sm:w-64 h-auto pointer-events-none z-0"
        fill="none"
      >
        <path d="M320 200H40C135 165 225 110 320 20V200Z" fill="#0B5ED7" />
        <path
          d="M40 200C135 165 225 110 320 20V5C218 98 125 155 15 200H40Z"
          fill="#F59E0B"
        />
      </svg>

      {/* Subtle Laurel Watermark */}
      <div className="absolute left-12 top-1/2 -translate-y-1/2 w-52 h-72 rounded-full border-14 border-blue-50/80 border-r-transparent border-t-transparent -rotate-12 pointer-events-none" />

      {/* Main Certificate Content Grid */}
      <div className="relative z-10 p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left / Center Primary Certificate Body (8 cols) */}
        <div className="lg:col-span-8 flex flex-col items-center text-center">
          {/* Issuer Logo */}
          <div className="flex items-center gap-3 mb-5">
            <div className="relative w-12 h-12 rounded-full bg-[#0B5ED7] flex items-center justify-center text-white shadow-xs">
              <Globe className="w-7 h-7 stroke-[1.75]" />
              <div className="absolute -top-2 -left-1 bg-[#0B5ED7] rounded-full p-0.5">
                <GraduationCap className="w-4 h-4 text-white fill-white" />
              </div>
            </div>
            <div className="text-left">
              <div className="text-xl font-extrabold text-slate-900 leading-none tracking-tight">
                Global
                <br />
                Students
              </div>
              <div className="text-[10px] font-semibold text-slate-600 mt-1 tracking-wide">
                Learn &bull; Grow &bull; Achieve
              </div>
            </div>
          </div>

          {/* Certificate Heading */}
          <h1 className="font-serif italic font-bold text-2xl sm:text-4xl text-slate-900 tracking-tight">
            Certificate of Completion
          </h1>

          {/* Gold Star Divider */}
          <div className="flex items-center gap-2.5 my-2.5 w-48">
            <div className="h-[1.5px] flex-1 bg-linear-to-r from-transparent to-amber-400" />
            <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
            <div className="h-[1.5px] flex-1 bg-linear-to-l from-transparent to-amber-400" />
          </div>

          {certificate.recipientName ? (
            <>
              <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">
                This is to certify that
              </p>
              <h2 className="font-serif italic font-bold text-2xl sm:text-4xl text-slate-900 my-2.5">
                {certificate.recipientName}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 font-medium">
                has successfully completed the course
              </p>
            </>
          ) : (
            <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">
              This certificate recognizes successful course completion.
            </p>
          )}

          {/* Course Title */}
          <h3 className="font-serif italic font-bold text-xl sm:text-2xl text-slate-900 mt-2 mb-2.5">
            {certificate.title}
          </h3>

          {certificate.description && (
            <p className="text-xs sm:text-sm text-slate-600 max-w-md leading-relaxed">
              {certificate.description}
            </p>
          )}

          {/* Bottom Metadata + Gold Ribbon Seal */}
          <div className="w-full mt-8 pt-4 grid grid-cols-3 items-center gap-2">
            {/* Issued On */}
            <div className="flex items-center justify-center sm:justify-start gap-2 text-left">
              <div className="w-7 h-7 rounded-lg bg-blue-50 text-[#0B5ED7] flex items-center justify-center shrink-0">
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] text-slate-500 font-medium">
                  Issued On
                </div>
                <div className="text-xs font-bold text-slate-900">
                  {certificate.issuedDate}
                </div>
              </div>
            </div>

            {/* Gold Rosette Seal */}
            <div className="flex flex-col items-center justify-center">
              <div className="relative flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-linear-to-b from-amber-300 via-amber-400 to-amber-500 p-1.5 shadow-md border-2 border-amber-200 flex items-center justify-center">
                  <div className="w-full h-full rounded-full border border-amber-700/30 flex items-center justify-center">
                    <GraduationCap className="w-7 h-7 text-slate-900 fill-slate-900" />
                  </div>
                </div>
                {/* Blue & Gold Ribbon Tails */}
                <div className="flex gap-1.5 -mt-1.5">
                  <div className="w-3.5 h-6 bg-[#0B5ED7] -rotate-12 rounded-b-xs" />
                  <div className="w-3.5 h-6 bg-amber-500 rotate-12 rounded-b-xs" />
                </div>
              </div>
            </div>

            {/* Certificate ID */}
            <div className="flex items-center justify-center sm:justify-end gap-2 text-left">
              <div className="w-7 h-7 rounded-lg bg-blue-50 text-[#0B5ED7] flex items-center justify-center shrink-0">
                <UserCheck className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] text-slate-500 font-medium">
                  Certificate ID
                </div>
                <div className="text-xs font-bold text-slate-900">
                  {certificate.certificateId}
                </div>
              </div>
            </div>
          </div>

          {/* Signature Row */}
          {(certificate.signatoryName || certificate.signatoryRole) && (
            <div className="w-full mt-5 flex flex-col sm:flex-row items-center justify-between gap-4 px-2">
              {certificate.signatoryName && (
                <div className="text-center">
                  <div className="font-serif italic text-xl text-slate-800 tracking-wider border-b border-slate-300 px-4 pb-0.5">
                    {certificate.signatoryName.split(' ')[1] || certificate.signatoryName}
                  </div>
                  <div className="text-xs font-bold text-slate-900 mt-1">
                    {certificate.signatoryName}
                  </div>
                  {certificate.signatoryRole && (
                    <div className="text-[10px] text-slate-500">
                      {certificate.signatoryRole}
                    </div>
                  )}
                </div>
              )}

              <div className="font-serif italic text-xs sm:text-sm text-slate-700">
                Together for a Smarter Tomorrow
              </div>
            </div>
          )}
        </div>

        {/* Right Embedded QR Verification Box (4 cols) */}
        <div className="lg:col-span-4 flex justify-center">
          <div className="w-full max-w-58 bg-white/95 backdrop-blur-xs rounded-2xl border border-slate-200/80 shadow-xs p-4 flex flex-col items-center text-center">
            <div className="w-36 h-36 rounded-xl border border-slate-100 p-2 bg-white flex items-center justify-center">
              <FaQrcode className="w-full h-full text-slate-900 stroke-[1.6]" />
            </div>

            {/* Verified Badge */}
            <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
              <span className="w-4 h-4 rounded-full bg-[#0B5ED7] text-white flex items-center justify-center">
                <Check className="w-2.5 h-2.5 stroke-3" />
              </span>
              Verified
            </div>

         
          </div>
        </div>
      </div>
    </div>
  );
};