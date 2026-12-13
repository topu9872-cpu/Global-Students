
"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  Files,
  FolderOpen,
  ClipboardCheck,
  HardDrive,
  Archive,
  BookOpen,
} from "lucide-react";



import type {
  LibraryResource,
  LibraryCategory,
} from "@/ADMINDASHBOARD/types/Library";
import LibraryOverview from "./library.overview";
import LibraryManagement from "./library.management";

type Tab =
  | "Overview"
  | "Resources"
  | "Categories"
  | "Approvals"
  | "Archived"
  | "Storage";




export const initialResources: LibraryResource[] = [
  {
    id: "LIB-001",
    title: "Introduction to Computer Science",
    description: "Computer science fundamentals and programming concepts.",
    author: "David J. Malan",
    category: "Computer Science",
    type: "PDF",
    language: "English",
    fileName: "computer-science.pdf",
    fileSize: 12.5,
    uploadedBy: "Global Students",
    uploadDate: "2026-12-10",
    status: "Published",
    access: "Free",
    allowDownloads: true,
    downloads: 1250,
    views: 4300,
    tags: ["Programming", "Computer Science"],
  },
  {
    id: "LIB-002",
    title: "Advanced Mathematics",
    description: "Advanced mathematics study materials.",
    author: "John Smith",
    category: "Mathematics",
    type: "PDF",
    language: "English",
    fileName: "advanced-math.pdf",
    fileSize: 8.4,
    uploadedBy: "Sarah Ahmed",
    uploadDate: "2026-12-11",
    status: "Published",
    access: "Premium",
    allowDownloads: false,
    downloads: 780,
    views: 2100,
    tags: ["Mathematics", "University"],
  },
  {
    id: "LIB-003",
    title: "Introduction to Physics",
    description: "Physics fundamentals and practical explanations.",
    author: "Robert Hall",
    category: "Science",
    type: "EPUB",
    language: "English",
    fileName: "physics.epub",
    fileSize: 5.2,
    uploadedBy: "Global Academy",
    uploadDate: "2026-12-12",
    status: "Pending Review",
    access: "Free",
    allowDownloads: true,
    downloads: 0,
    views: 0,
    tags: ["Physics", "Science"],
  },
  {
    id: "LIB-004",
    title: "Research Methodology",
    description: "A guide to academic research and methodology.",
    author: "Michael Brown",
    category: "Research",
    type: "Research Paper",
    language: "English",
    fileName: "research.pdf",
    fileSize: 3.8,
    uploadedBy: "John Smith",
    uploadDate: "2026-12-09",
    status: "Draft",
    access: "Premium",
    allowDownloads: false,
    downloads: 0,
    views: 0,
    tags: ["Research", "Academic"],
  },
  {
    id: "LIB-005",
    title: "English Grammar Notes",
    description: "Essential English grammar and vocabulary notes.",
    author: "Emily Wilson",
    category: "Languages",
    type: "Notes",
    language: "English",
    fileName: "grammar-notes.pdf",
    fileSize: 2.1,
    uploadedBy: "Global Students",
    uploadDate: "2026-12-08",
    status: "Rejected",
    access: "Free",
    allowDownloads: true,
    downloads: 0,
    views: 0,
    tags: ["English", "Grammar"],
  },
];

export const initialCategories: LibraryCategory[] = [
  {
    id: "CAT-001",
    name: "Computer Science",
    description: "Programming, software and computing.",
    isActive: true,
  },
  {
    id: "CAT-002",
    name: "Mathematics",
    description: "Mathematics and related subjects.",
    isActive: true,
  },
  {
    id: "CAT-003",
    name: "Science",
    description: "Physics, chemistry and biology.",
    isActive: true,
  },
  {
    id: "CAT-004",
    name: "Languages",
    description: "Language learning resources.",
    isActive: true,
  },
  {
    id: "CAT-005",
    name: "Research",
    description: "Academic papers and research.",
    isActive: true,
  },
];


export default function LibraryPage() {
  const [activeTab, setActiveTab] = useState<Tab>("Overview");

  const [resources, setResources] =
    useState<LibraryResource[]>(initialResources);

  const [categories, setCategories] =
    useState<LibraryCategory[]>(initialCategories);

  const tabs = [
    { name: "Overview", icon: LayoutDashboard },
    { name: "Resources", icon: Files },
    { name: "Categories", icon: FolderOpen },
    { name: "Approvals", icon: ClipboardCheck },
    { name: "Archived", icon: Archive },
    { name: "Storage", icon: HardDrive },
  ] as const;

  const pendingCount = resources.filter(
    (resource) => resource.status === "Pending Review"
  ).length;

  return (
    <main className="min-h-screen space-y-6 p-4 sm:p-6 lg:p-8">
      {/* ADMIN HEADER */}
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex size-12 items-center justify-center rounded-xl bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-400">
            <BookOpen size={24} />
          </div>

          <div>
            <h1 className="text-2xl font-semibold">
              Library Management
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Admin control panel for managing platform resources.
            </p>
          </div>
        </div>

        <div className="text-xs text-gray-500">
          Administrator Workspace
        </div>
      </header>

      {/* ADMIN NAVIGATION */}
      <nav className="overflow-x-auto border-b dark:border-gray-800">
        <div className="flex min-w-max gap-6">
          {tabs.map(({ name, icon: Icon }) => (
            <button
              key={name}
              onClick={() => setActiveTab(name)}
              className={`flex items-center gap-2 border-b-2 px-1 pb-3 text-sm font-medium transition ${
                activeTab === name
                  ? "border-sky-600 text-sky-600"
                  : "border-transparent text-gray-500 hover:text-gray-900 dark:hover:text-white"
              }`}
            >
              <Icon size={17} />
              {name}

              {name === "Approvals" && pendingCount > 0 && (
                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs text-amber-700">
                  {pendingCount}
                </span>
              )}
            </button>
          ))}
        </div>
      </nav>

      {/* ADMIN CONTENT */}
      {activeTab === "Overview" ? (
        <LibraryOverview
          resources={resources}
          onNavigate={(tab) => setActiveTab(tab as Tab)}
        />
      ) : (
        <LibraryManagement
          section={activeTab}
          resources={resources}
          setResources={setResources}
          categories={categories}
          setCategories={setCategories}
        />
      )}
    </main>
  );
}
