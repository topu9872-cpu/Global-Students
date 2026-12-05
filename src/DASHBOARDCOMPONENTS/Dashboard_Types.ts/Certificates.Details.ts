export type CertificateCategory =
  | 'All Certificates'
  | 'Course Completion'
  | 'Academic'
  | 'Professional'
  | 'Achievement';

export type CertificateVariant = 'course' | 'partner' | 'academic' | 'achievement';

export interface Certificate {
  id: string;
  certificateId: string;
  recipientName?: string;
  title: string;
  description?: string;
  issuer: string;
  issuedDate: string;
  expiryDate?: string;
  timestamp: number;
  category: Exclude<CertificateCategory, 'All Certificates'>;
  variant: CertificateVariant;
  cardLabel: string;
  signatoryName?: string;
  signatoryRole?: string;
  verified: boolean;
}