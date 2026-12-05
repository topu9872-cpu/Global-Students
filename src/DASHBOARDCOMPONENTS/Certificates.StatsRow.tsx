import React from 'react';
import { Award } from 'lucide-react';

interface StatsRowProps {
  totalCertificates: number;
}

export const StatsRow: React.FC<StatsRowProps> = ({ totalCertificates }) => {
  return (
    <div className="inline-flex w-fit items-center gap-2.5 rounded-2xl border border-(--accent-color)/20 bg-(--accent-soft) px-4 py-3 text-(--accent-color)">
      <Award className="h-5 w-5 shrink-0" />
      <span className="font-bold text-(--text-primary)">{totalCertificates}</span>
      <span className="text-sm font-medium text-(--text-secondary)">
        {totalCertificates === 1 ? 'certificate' : 'certificates'}
      </span>
    </div>
  );
};