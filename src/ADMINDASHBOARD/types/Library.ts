
export type ResourceStatus =
  | "Published"
  | "Draft"
  | "Pending Review"
  | "Rejected"
  | "Archived";

export type ResourceType =
  | "PDF"
  | "EPUB"
  | "Document"
  | "Notes"
  | "Research Paper"
  | "Presentation"
  | "Other";

export type ResourceAccess = "Free" | "Premium";

export interface LibraryResource {
  id: string;
  title: string;
  description: string;
  author: string;
  category: string;
  type: ResourceType;
  language: string;
  fileName: string;
  fileSize: number;
  uploadedBy: string;
  uploadDate: string;
  status: ResourceStatus;
  access: ResourceAccess;
  allowDownloads: boolean;
  downloads: number;
  views: number;
  tags: string[];
}

export interface LibraryCategory {
  id: string;
  name: string;
  description: string;
  isActive: boolean;
}

export interface ResourceForm {
  title: string;
  description: string;
  author: string;
  category: string;
  type: ResourceType;
  language: string;
  access: ResourceAccess;
  allowDownloads: boolean;
  tags: string;
}
