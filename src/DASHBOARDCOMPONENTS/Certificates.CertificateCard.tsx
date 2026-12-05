import React from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  UserCheck,
  Calendar,
  Fingerprint,
  Eye,
  Download,
  Share2,
} from 'lucide-react';
import { CertificateThumbnail } from './Certificates.CertificateThumbnail';
import type { Certificate } from './Dashboard_Types.ts/Certificates';


interface CertificateCardProps {
  certificate: Certificate;
  onDownload: (cert: Certificate) => void;
}

export const CertificateCard: React.FC<CertificateCardProps> = ({
  certificate,
  onDownload,
}) => {
  return (
    <div className="bg-(--card-bg) rounded-2xl p-4 border border-(--border-color) shadow-xs hover:shadow-md transition-shadow flex flex-col sm:flex-row items-start sm:items-center gap-4">
      <CertificateThumbnail
        variant={certificate.variant}
        label={certificate.cardLabel}
      />

      <div className="flex-1 min-w-0 w-full">
        {/* Verified Pill */}
        {certificate.verified && (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-200 mb-2">
            <CheckCircle2 className="w-3.5 h-3.5 fill-emerald-500 text-white" />
            Verified
          </span>
        )}

        {/* Title */}
        <h3 className="text-base font-bold text-(--text-primary) truncate">
          {certificate.title}
        </h3>

        {/* Metadata List */}
        <div className="mt-1.5 space-y-1 text-xs text-(--text-secondary)">
          <div className="flex items-center gap-1.5">
            <UserCheck className="w-3.5 h-3.5 text-(--accent-color) shrink-0" />
            <span>{certificate.issuer}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-(--text-secondary) shrink-0" />
            <span>Issued: {certificate.issuedDate}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Fingerprint className="w-3.5 h-3.5 text-(--accent-color) shrink-0" />
            <span>ID: {certificate.certificateId}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-3.5 flex items-center gap-2">
          <Link
            href={`/certificates/verify/${certificate.id}`}
            aria-label="View Certificate"
            title="View Certificate"
            className="p-1.5 rounded-lg bg-(--accent-soft) hover:opacity-80 text-(--accent-color) transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
          </Link>

          <button
            onClick={() => onDownload(certificate)}
            aria-label="Download Certificate"
            title="Download Certificate"
            className="p-1.5 rounded-lg bg-(--accent-soft) hover:opacity-80 text-(--accent-color) transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
          </button>

          <button
            type="button"
            aria-label="Share Certificate"
            title="Share Certificate"
            className="p-1.5 rounded-lg bg-(--accent-soft) hover:opacity-80 text-(--accent-color) transition-colors cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};