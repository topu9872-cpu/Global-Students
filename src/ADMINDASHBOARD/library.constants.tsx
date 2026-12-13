import type {
  LibraryResource,
  ResourceForm,
  ResourceStatus,
  ResourceType,
} from "@/ADMINDASHBOARD/types/Library";

export type LibrarySection =
  | "Resources"
  | "Categories"
  | "Approvals"
  | "Archived"
  | "Storage";

export const EMPTY_RESOURCE_FORM: ResourceForm = {
  title: "",
  description: "",
  author: "",
  category: "",
  type: "PDF",
  language: "English",
  access: "Free",
  allowDownloads: true,
  tags: "",
};

export const RESOURCE_STATUS_BADGES: Record<ResourceStatus, string> = {
  Published: "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20",
  Draft: "bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-600/15",
  "Pending Review": "bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-600/20",
  Rejected: "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-600/20",
  Archived: "bg-zinc-100 text-zinc-700 ring-1 ring-inset ring-zinc-600/15",
};

export const RESOURCE_TYPES: ResourceType[] = [
  "PDF",
  "EPUB",
  "Document",
  "Notes",
  "Research Paper",
  "Presentation",
  "Other",
];

export const RESOURCE_FILTER_STATUSES = [
  "All",
  "Published",
  "Draft",
  "Pending Review",
  "Rejected",
] as const;

export const UI_INPUT_CLASS =
  "w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-2xs transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/15 focus:outline-none";

export function inferResourceType(
  file: File | null,
  fallback: ResourceType
): ResourceType {
  if (!file) return fallback;
  const ext = file.name.split(".").pop()?.toLowerCase();

  switch (ext) {
    case "pdf":
      return "PDF";
    case "epub":
      return "EPUB";
    case "doc":
    case "docx":
      return "Document";
    case "ppt":
    case "pptx":
      return "Presentation";
    default:
      return fallback;
  }
}

export function formatFileSizeMb(bytes: number): number {
  return Number((bytes / (1024 * 1024)).toFixed(2));
}

export function getResourceSummaryStats(resources: LibraryResource[]) {
  const totalViews = resources.reduce((sum, item) => sum + item.views, 0);
  const totalDownloads = resources.reduce((sum, item) => sum + item.downloads, 0);
  const totalStorageMb = Number(
    resources.reduce((sum, item) => sum + item.fileSize, 0).toFixed(2)
  );

  return { totalViews, totalDownloads, totalStorageMb };
}