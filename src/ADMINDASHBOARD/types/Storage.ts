
export type StorageProvider =
  | "Cloudflare R2"
  | "AWS S3"
  | "Custom Storage";

export type FileType =
  | "PDF"
  | "Image"
  | "Video"
  | "Document"
  | "Other";

export interface StorageFile {
  id: string;
  name: string;
  type: FileType;
  size: number;
  provider: StorageProvider;
  module: string;
  uploadedBy: string;
  uploadedAt: string;
  url: string;
}

export interface StorageProviderConfig {
  name: StorageProvider;
  isActive: boolean;
  totalFiles: number;
  usedStorage: number;
}
