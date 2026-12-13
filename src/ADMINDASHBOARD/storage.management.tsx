
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Trash2,
  File,
  Image,
  Video,
  FileText,
  Cloud,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

import {
  StorageFile,
  StorageProviderConfig,
  StorageProvider,
} from "@/ADMINDASHBOARD/types/Storage";

type Section = "Files" | "Providers" | "Large Files" | "Cleanup";

interface Props {
  section: Section;
  files: StorageFile[];
  setFiles: React.Dispatch<React.SetStateAction<StorageFile[]>>;
  providers: StorageProviderConfig[];
  setProviders: React.Dispatch<React.SetStateAction<StorageProviderConfig[]>>;
}

const providerNames: StorageProvider[] = [
  "Cloudflare R2",
  "AWS S3",
  "Custom Storage",
];

const formatStorage = (mb: number) =>
  mb >= 1024
    ? `${(mb / 1024).toFixed(2)} GB`
    : `${mb.toFixed(1)} MB`;

const fileIcons = {
  PDF: FileText,
  Image: Image,
  Video: Video,
  Document: FileText,
  Other: File,
};

const StorageManagement = ({
  section,
  files,
  setFiles,
  providers,
  setProviders,
}: Props) => {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [notice, setNotice] = useState("");

  const filteredFiles = useMemo(() => {
    let result = [...files];

    if (search.trim()) {
      result = result.filter((file) =>
        [file.id, file.name, file.module, file.uploadedBy]
          .join(" ")
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    }

    if (typeFilter !== "All") {
      result = result.filter((file) => file.type === typeFilter);
    }

    if (section === "Large Files") {
      result = result.filter((file) => file.size >= 100);
      result.sort((a, b) => b.size - a.size);
    }

    return result;
  }, [files, search, typeFilter, section]);

  const toggleSelection = (id: string) => {
    setSelectedIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const toggleAll = () => {
    const visibleIds = filteredFiles.map((file) => file.id);
    const allSelected = visibleIds.every((id) => selectedIds.includes(id));

    setSelectedIds((previous) =>
      allSelected
        ? previous.filter((id) => !visibleIds.includes(id))
        : [...new Set([...previous, ...visibleIds])]
    );
  };

  const deleteFiles = (ids: string[]) => {
    setFiles((previous) =>
      previous.filter((file) => !ids.includes(file.id))
    );

    setSelectedIds((previous) =>
      previous.filter((id) => !ids.includes(id))
    );

    setDeleteId(null);
    setNotice(`${ids.length} file(s) deleted successfully.`);
  };

  const toggleProvider = (name: StorageProvider) => {
    setProviders((previous) =>
      previous.map((provider) =>
        provider.name === name
          ? { ...provider, isActive: !provider.isActive }
          : provider
      )
    );
  };

  const updateNotice = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 3000);
  };

  return (
    <div className="space-y-5">
      {notice && (
        <div className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
          <CheckCircle2 size={17} />
          {notice}
        </div>
      )}

      {section === "Providers" ? (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {providers.map((provider) => (
            <div
              key={provider.name}
              className="rounded-xl border border-gray-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <Cloud className="text-teal-600" size={24} />

                <span
                  className={`rounded-full px-3 py-1 text-xs ${
                    provider.isActive
                      ? "bg-green-50 text-green-700"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {provider.isActive ? "Active" : "Inactive"}
                </span>
              </div>

              <h3 className="mt-4 font-semibold text-gray-900">
                {provider.name}
              </h3>

              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Files</span>
                  <span className="text-gray-900">
                    {files.filter((file) => file.provider === provider.name).length}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500">Used Storage</span>
                  <span className="text-gray-900">
                    {formatStorage(
                      files
                        .filter((file) => file.provider === provider.name)
                        .reduce((total, file) => total + file.size, 0)
                    )}
                  </span>
                </div>
              </div>

              <button
                onClick={() => toggleProvider(provider.name)}
                className={`mt-5 w-full rounded-lg px-4 py-2 text-sm font-medium ${
                  provider.isActive
                    ? "border border-gray-200 text-gray-700 hover:bg-gray-50"
                    : "bg-teal-700 text-white hover:bg-teal-800"
                }`}
              >
                {provider.isActive ? "Deactivate" : "Activate"}
              </button>
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search files..."
                className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-teal-600"
              />
            </div>

            <select
              value={typeFilter}
              onChange={(event) => setTypeFilter(event.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700"
            >
              <option value="All">All File Types</option>
              <option value="PDF">PDF</option>
              <option value="Image">Image</option>
              <option value="Video">Video</option>
              <option value="Document">Document</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {section === "Cleanup" && (
            <div className="flex flex-col justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 text-amber-600" size={20} />
                <div>
                  <p className="text-sm font-semibold text-amber-900">
                    Storage Cleanup
                  </p>
                  <p className="mt-1 text-xs text-amber-800">
                    Select files you no longer need. Deleted files cannot be restored.
                  </p>
                </div>
              </div>

              <button
                onClick={() => setDeleteId("bulk")}
                disabled={selectedIds.length === 0}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Delete Selected ({selectedIds.length})
              </button>
            </div>
          )}

          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 px-5 py-4">
              <div>
                <h2 className="font-semibold text-gray-900">{section}</h2>
                <p className="mt-1 text-xs text-gray-500">
                  {filteredFiles.length} files found
                </p>
              </div>

              {section !== "Cleanup" && selectedIds.length > 0 && (
                <button
                  onClick={() => setDeleteId("bulk")}
                  className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-100"
                >
                  <Trash2 size={15} />
                  Delete Selected ({selectedIds.length})
                </button>
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-212 text-left text-sm">
                <thead className="bg-gray-50 text-xs text-gray-500">
                  <tr>
                    <th className="px-5 py-3">
                      <input
                        type="checkbox"
                        checked={
                          filteredFiles.length > 0 &&
                          filteredFiles.every((file) =>
                            selectedIds.includes(file.id)
                          )
                        }
                        onChange={toggleAll}
                        aria-label="Select all files"
                      />
                    </th>
                    <th className="px-5 py-3 font-medium">File</th>
                    <th className="px-5 py-3 font-medium">Module</th>
                    <th className="px-5 py-3 font-medium">Provider</th>
                    <th className="px-5 py-3 font-medium">Size</th>
                    <th className="px-5 py-3 font-medium">Uploaded</th>
                    <th className="px-5 py-3 text-right font-medium">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filteredFiles.map((file) => {
                    const Icon = fileIcons[file.type];

                    return (
                      <tr key={file.id} className="hover:bg-gray-50">
                        <td className="px-5 py-4">
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(file.id)}
                            onChange={() => toggleSelection(file.id)}
                            aria-label={`Select ${file.name}`}
                          />
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="rounded-lg bg-teal-50 p-2">
                              <Icon size={18} className="text-teal-700" />
                            </div>
                            <div>
                              <p className="max-w-58 truncate font-medium text-gray-900">
                                {file.name}
                              </p>
                              <p className="mt-1 text-xs text-gray-500">
                                {file.id} · {file.type}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-4 text-gray-600">
                          {file.module}
                        </td>

                        <td className="px-5 py-4 text-gray-600">
                          {file.provider}
                        </td>

                        <td className="px-5 py-4 font-medium text-gray-700">
                          {formatStorage(file.size)}
                        </td>

                        <td className="px-5 py-4 text-gray-500">
                          {file.uploadedAt}
                        </td>

                        <td className="px-5 py-4 text-right">
                          <button
                            onClick={() => setDeleteId(file.id)}
                            title="Delete file"
                            className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                          >
                            <Trash2 size={17} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              {filteredFiles.length === 0 && (
                <div className="py-12 text-center text-sm text-gray-500">
                  No files found.
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl">
            <h3 className="font-semibold text-gray-900">
              Delete {deleteId === "bulk" ? "selected files" : "this file"}?
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              This action cannot be undone. Are you sure you want to continue?
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={() =>
                  deleteFiles(
                    deleteId === "bulk" ? selectedIds : [deleteId]
                  )
                }
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StorageManagement;
