'use client';

import React, { useState } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import type { Certificate } from './Dashboard_Types.ts/Certificates';

interface RightSidebarProps {
  certificates: Certificate[];
}

export const RightSidebar: React.FC<RightSidebarProps> = ({ certificates }) => {
  const [query, setQuery] = useState('');
  const [verificationResult, setVerificationResult] = useState<{
    status: 'valid' | 'invalid';
    message: string;
  } | null>(null);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = query.trim().toUpperCase();
    if (!cleaned) return;

    const found = certificates.find(
      (c) =>
        c.certificateId.toUpperCase() === cleaned ||
        cleaned.includes(c.certificateId.toUpperCase())
    );

    if (found) {
      setVerificationResult({
        status: 'valid',
        message: `Verified: ${found.title} (${found.issuer})`,
      });
    } else {
      setVerificationResult({
        status: 'invalid',
        message: 'No matching certificate found for this ID.',
      });
    }
  };

  return (
    <aside className="space-y-5">
      {/* Certificate Verification Card */}
      <div className="bg-(--card-bg) rounded-2xl p-5 border border-(--border-color) shadow-xs">
        <div className="flex items-start gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-(--accent-soft) text-(--accent-color) flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6 fill-(--accent-color) text-(--card-bg)" />
          </div>
          <div>
            <h2 className="text-base font-bold text-(--text-primary)">
              Certificate Verification
            </h2>
            <p className="text-xs text-(--text-secondary) mt-0.5 leading-relaxed">
              Verify any Global Students or Partner certificate.
            </p>
          </div>
        </div>

        <form onSubmit={handleVerify} className="mt-4 flex items-center gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter Certificate ID or URL..."
            className="flex-1 min-w-0 px-3 py-2 rounded-xl border border-(--border-color) bg-(--card-bg) text-xs text-(--text-primary) placeholder:text-(--text-secondary) focus:outline-none focus:border-(--accent-color)"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-(--accent-color) hover:opacity-90 text-white text-xs font-semibold transition-colors shrink-0 cursor-pointer"
          >
            Verify
          </button>
        </form>

        {verificationResult && (
          <div
            className={`mt-3 p-2.5 rounded-xl text-xs flex items-center gap-2 ${
              verificationResult.status === 'valid'
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-200 dark:border-emerald-900'
                : 'bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-950/40 dark:text-rose-200 dark:border-rose-900'
            }`}
          >
            {verificationResult.status === 'valid' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <XCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{verificationResult.message}</span>
          </div>
        )}

      </div>
    </aside>
  );
};