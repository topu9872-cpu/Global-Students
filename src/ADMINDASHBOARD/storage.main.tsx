
"use client";

import { useState } from "react";
import {
  HardDrive,
  LayoutDashboard,
  Files,
  Cloud,
  FileWarning,
  Trash2,
} from "lucide-react";


import {
  StorageFile,
  StorageProviderConfig,
} from "@/ADMINDASHBOARD/types/Storage";
import StorageOverview from "./storage.overview";
import StorageManagement from "./storage.management";

export const initialStorageFiles: StorageFile[] = [
  {
    id: "FILE-1001",
    name: "Introduction-to-Programming.pdf",
    type: "PDF",
    size: 15.5,
    provider: "Cloudflare R2",
    module: "Library",
    uploadedBy: "Rahim Ahmed",
    uploadedAt: "2026-12-12",
    url: "#",
  },
  {
    id: "FILE-1002",
    name: "profile-image.png",
    type: "Image",
    size: 2.4,
    provider: "Cloudflare R2",
    module: "Profile",
    uploadedBy: "Sarah Khan",
    uploadedAt: "2026-12-11",
    url: "#",
  },
  {
    id: "FILE-1003",
    name: "React-Course-Introduction.mp4",
    type: "Video",
    size: 450,
    provider: "AWS S3",
    module: "Courses",
    uploadedBy: "Admin",
    uploadedAt: "2026-12-10",
    url: "#",
  },
  {
    id: "FILE-1004",
    name: "Research-Paper.pdf",
    type: "PDF",
    size: 25.8,
    provider: "Cloudflare R2",
    module: "Library",
    uploadedBy: "John Smith",
    uploadedAt: "2026-12-09",
    url: "#",
  },
  {
    id: "FILE-1005",
    name: "Community-Post-Image.jpg",
    type: "Image",
    size: 5.2,
    provider: "AWS S3",
    module: "Community",
    uploadedBy: "Nusrat Jahan",
    uploadedAt: "2026-12-08",
    url: "#",
  },
  {
    id: "FILE-1006",
    name: "Study-Notes.docx",
    type: "Document",
    size: 8.7,
    provider: "Cloudflare R2",
    module: "Library",
    uploadedBy: "Alex Martin",
    uploadedAt: "2026-12-07",
    url: "#",
  },
  {
    id: "FILE-1007",
    name: "Course-Lesson-02.mp4",
    type: "Video",
    size: 820,
    provider: "AWS S3",
    module: "Courses",
    uploadedBy: "Admin",
    uploadedAt: "2026-12-06",
    url: "#",
  },
];

export const initialProviders: StorageProviderConfig[] = [
  {
    name: "Cloudflare R2",
    isActive: true,
    totalFiles: 4,
    usedStorage: 52.4,
  },
  {
    name: "AWS S3",
    isActive: false,
    totalFiles: 3,
    usedStorage: 1275.2,
  },
  {
    name: "Custom Storage",
    isActive: false,
    totalFiles: 0,
    usedStorage: 0,
  },
];

export const TOTAL_STORAGE_GB = 1000;




type Tab =
  | "Overview"
  | "Files"
  | "Providers"
  | "Large Files"
  | "Cleanup";

const tabs = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Files", icon: Files },
  { label: "Providers", icon: Cloud },
  { label: "Large Files", icon: FileWarning },
  { label: "Cleanup", icon: Trash2 },
] as const;

const StoragePage = () => {
  const [activeTab, setActiveTab] = useState<Tab>("Overview");

  const [files, setFiles] =
    useState<StorageFile[]>(initialStorageFiles);

  const [providers, setProviders] =
    useState<StorageProviderConfig[]>(initialProviders);

  return (
    <main className="space-y-6 p-4 sm:p-6 lg:p-8">
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-teal-50 p-3">
          <HardDrive className="text-teal-700" size={23} />
        </div>

        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Storage Management
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage files, storage providers and storage usage.
          </p>
        </div>
      </div>

      <div className="overflow-x-auto border-b border-gray-200">
        <div className="flex min-w-max gap-6">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.label;

            return (
              <button
                key={tab.label}
                onClick={() => setActiveTab(tab.label)}
                className={`flex items-center gap-2 border-b-2 px-1 pb-3 text-sm font-medium transition ${
                  isActive
                    ? "border-teal-600 text-teal-700"
                    : "border-transparent text-gray-500 hover:text-gray-900"
                }`}
              >
                <Icon size={17} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {activeTab === "Overview" ? (
        <StorageOverview
          files={files}
          providers={providers}
        />
      ) : (
        <StorageManagement
          section={activeTab}
          files={files}
          setFiles={setFiles}
          providers={providers}
          setProviders={setProviders}
        />
      )}
    </main>
  );
};

export default StoragePage;
