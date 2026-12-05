'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ArrowLeft,
  Download,
  Share2,
  Printer,
  ShieldCheck,
  UserCheck,
  Calendar,
  GraduationCap,
  Link2,
  Copy,
  Check,
  Info,
  Send,
} from 'lucide-react';
import { CERTIFICATES } from './Certificates.main';
import type { Certificate as CertificateDetails } from './Dashboard_Types.ts/Certificates.Details';
import { CertificatesDocument } from './Certificates.ViewDocument';

export default function ViewCertificatePage({
  backButton,
}: {
  backButton?: React.ReactNode;
}) {
  const params = useParams<{ id: string }>();
  const [copied, setCopied] = useState(false);

  const certificate: CertificateDetails =
    CERTIFICATES.find(
      (item) =>
        item.id === params?.id ||
        item.certificateId.toLowerCase() === params?.id?.toLowerCase()
    ) || CERTIFICATES[0];

  const verificationUrl = `https://globalstudents.org/verify/${certificate.certificateId}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(verificationUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: `${certificate.title} - Certificate`,
        text: certificate.recipientName
          ? `Verify ${certificate.recipientName}'s certificate (${certificate.certificateId})`
          : `Verify certificate ${certificate.certificateId}`,
        url: verificationUrl,
      });
    } else {
      handleCopyLink();
    }
  };

  return (
    <div className="min-h-screen bg-(--page-bg) text-(--text-primary) pb-10">
      {/* Top Navigation & Action Bar */}
      <header className="bg-(--card-bg) border-b border-(--border-color) sticky top-0 z-30 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Back Button + Title */}
          <div className="flex items-center gap-3">
            {backButton ?? (
              <Link
                href="/certificates"
                className="w-9 h-9 rounded-full bg-(--accent-soft) hover:opacity-80 flex items-center justify-center text-(--accent-color) transition-colors"
                aria-label="Back to Certificates"
              >
                <ArrowLeft className="w-4 h-4" />
              </Link>
            )}
            <h1 className="text-lg font-bold text-(--text-primary)">
              View Certificate
            </h1>
          </div>

          {/* Primary Actions */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-(--accent-color) hover:opacity-90 text-white text-xs sm:text-sm font-semibold transition-colors shadow-xs cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </button>

            <button
              onClick={handleShare}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-(--accent-soft) hover:opacity-80 text-(--text-primary) text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span className="hidden sm:inline">Share</span>
            </button>

            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-(--accent-soft) hover:opacity-80 text-(--text-primary) text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">Print</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Certificate Preview + Verification Link Card (8 cols) */}
          <div className="lg:col-span-8 space-y-5">
            <CertificatesDocument
              certificate={certificate}
              verificationUrl={verificationUrl}
            />

            {/* Bottom Verification Link Box */}
            <div className="bg-(--card-bg) rounded-2xl p-5 border border-(--border-color) shadow-xs print:hidden">
              <div className="flex items-center gap-2 text-sm font-bold text-(--text-primary) mb-3">
                <Link2 className="w-4 h-4 text-(--accent-color)" />
                <span>Verification Link</span>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <input
                  type="text"
                  readOnly
                  value={verificationUrl}
                  className="flex-1 bg-(--page-bg) border border-(--border-color) rounded-xl px-4 py-2.5 text-xs sm:text-sm font-medium text-(--text-primary) focus:outline-none focus:ring-2 focus:ring-(--accent-color)"
                />
                <button
                  onClick={handleCopyLink}
                  aria-label={copied ? 'Verification link copied' : 'Copy verification link'}
                  title={copied ? 'Copied' : 'Copy verification link'}
                  className="inline-flex items-center justify-center p-2.5 rounded-xl bg-(--accent-color) hover:opacity-90 text-white transition-colors shrink-0 cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Sidebar Metadata & Actions (4 cols) */}
          <aside className="lg:col-span-4 space-y-4 print:hidden">
            {/* Green Verified Banner Card */}
            <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 rounded-2xl p-4 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-(--text-primary)">
                  Certificate Verified
                </h2>
                <p className="text-xs text-(--text-secondary) mt-0.5 leading-relaxed">
                  This certificate is authentic and issued by {certificate.issuer}.
                </p>
              </div>
            </div>

            {/* Certificate Details Card */}
            <div className="bg-(--card-bg) rounded-2xl p-5 border border-(--border-color) shadow-xs space-y-5">
              <div>
                <h2 className="text-base font-bold text-(--text-primary) mb-4">
                  Certificate Details
                </h2>

                <ul className="space-y-3.5 text-xs">
                  <li className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-lg bg-(--accent-soft) text-(--accent-color) flex items-center justify-center shrink-0">
                      <UserCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-(--text-secondary) font-medium">
                        Certificate ID
                      </div>
                      <div className="text-(--text-primary) font-bold mt-0.5">
                        {certificate.certificateId}
                      </div>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-lg bg-(--accent-soft) text-(--accent-color) flex items-center justify-center shrink-0">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-(--text-secondary) font-medium">
                        Course Name
                      </div>
                      <div className="text-(--text-primary) font-bold mt-0.5">
                        {certificate.title}
                      </div>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-lg bg-(--accent-soft) text-(--accent-color) flex items-center justify-center shrink-0">
                      <GraduationCap className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-(--text-secondary) font-medium">Issued By</div>
                      <div className="text-(--text-primary) font-bold mt-0.5">
                        {certificate.issuer}
                      </div>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-lg bg-(--accent-soft) text-(--accent-color) flex items-center justify-center shrink-0">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-(--text-secondary) font-medium">
                        Issue Date
                      </div>
                      <div className="text-(--text-primary) font-bold mt-0.5">
                        {certificate.issuedDate}
                      </div>
                    </div>
                  </li>

                  {certificate.expiryDate && (
                    <li className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-lg bg-(--accent-soft) text-(--accent-color) flex items-center justify-center shrink-0">
                        <Calendar className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-(--text-secondary) font-medium">
                          Expiry Date
                        </div>
                        <div className="text-(--text-primary) font-bold mt-0.5">
                          {certificate.expiryDate}
                        </div>
                      </div>
                    </li>
                  )}
                </ul>
              </div>

              {/* Share Certificate Social Buttons */}
              <div className="pt-4 border-t border-(--border-color)">
                <h3 className="text-sm font-bold text-(--text-primary) mb-3">
                  Share Certificate
                </h3>
                <div className="flex items-center gap-2.5">
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                      verificationUrl
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Share on LinkedIn"
                    className="w-9 h-9 rounded-full bg-[#0A66C2] hover:opacity-90 text-white font-bold text-xs flex items-center justify-center transition-opacity"
                  >
                    in
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
                      verificationUrl
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Share on X"
                    className="w-9 h-9 rounded-full bg-slate-950 hover:opacity-90 text-white font-bold text-xs flex items-center justify-center transition-opacity"
                  >
                    𝕏
                  </a>
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                      verificationUrl
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Share on Facebook"
                    className="w-9 h-9 rounded-full bg-[#1877F2] hover:opacity-90 text-white font-bold text-sm flex items-center justify-center transition-opacity"
                  >
                    f
                  </a>
                  <a
                    href={`https://t.me/share/url?url=${encodeURIComponent(
                      verificationUrl
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Share on Telegram"
                    className="w-9 h-9 rounded-full bg-[#229ED9] hover:opacity-90 text-white flex items-center justify-center transition-opacity"
                  >
                    <Send className="w-4 h-4 -ml-0.5" />
                  </a>
                  <button
                    onClick={handleCopyLink}
                    aria-label="Copy Link"
                    className="w-9 h-9 rounded-full bg-(--accent-soft) hover:opacity-80 text-(--accent-color) flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Link2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* About This Certificate Box */}
              <div className="bg-(--accent-soft) rounded-xl p-3.5 flex items-start gap-2.5">
                <div className="w-5 h-5 rounded-full bg-(--accent-color) text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Info className="w-3 h-3" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-(--text-primary)">
                    About This Certificate
                  </h4>
                  <p className="text-[11px] text-(--text-secondary) mt-1 leading-relaxed">
                    This certificate validates your completion of the course and
                    skills acquired in the program.
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Back to My Certificates Button */}
            <Link
              href="/certificates"
              className="w-full py-3 px-4 rounded-2xl bg-(--card-bg) hover:bg-(--accent-soft) border border-(--border-color) text-(--accent-color) text-sm font-semibold flex items-center justify-center gap-2 shadow-2xs transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to My Certificates</span>
            </Link>
          </aside>
        </div>
      </main>
    </div>
  );
}