
import {
  HardDrive,
  Database,
  File,
  Cloud,
} from "lucide-react";

import { StorageFile, StorageProviderConfig } from "@/ADMINDASHBOARD/types/Storage";
import { TOTAL_STORAGE_GB } from "./storage.main";

interface Props {
  files: StorageFile[];
  providers: StorageProviderConfig[];
}

const formatStorage = (mb: number) => {
  if (mb >= 1024) return `${(mb / 1024).toFixed(2)} GB`;
  return `${mb.toFixed(1)} MB`;
};

const StorageOverview = ({ files, providers }: Props) => {
  const usedMB = files.reduce((total, file) => total + file.size, 0);
  const usedGB = usedMB / 1024;
  const availableGB = Math.max(TOTAL_STORAGE_GB - usedGB, 0);
  const usagePercentage = Math.min((usedGB / TOTAL_STORAGE_GB) * 100, 100);

  const stats = [
    {
      label: "Total Storage",
      value: `${TOTAL_STORAGE_GB} GB`,
      icon: HardDrive,
    },
    {
      label: "Used Storage",
      value: formatStorage(usedMB),
      icon: Database,
    },
    {
      label: "Available Storage",
      value: `${availableGB.toFixed(2)} GB`,
      icon: Cloud,
    },
    {
      label: "Total Files",
      value: files.length.toLocaleString(),
      icon: File,
    },
  ];

  const fileTypes = files.reduce<Record<string, number>>((result, file) => {
    result[file.type] = (result[file.type] || 0) + file.size;
    return result;
  }, {});

  const activeProviders = providers.filter((provider) => provider.isActive);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-xl border border-gray-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">{stat.label}</p>
                <Icon size={20} className="text-teal-600" />
              </div>

              <p className="mt-3 text-2xl font-semibold text-gray-900">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h2 className="font-semibold text-gray-900">
            Storage Usage
          </h2>

          <div className="mt-5 flex items-center justify-between text-sm">
            <span className="text-gray-500">Used Storage</span>
            <span className="font-medium text-gray-900">
              {formatStorage(usedMB)} / {TOTAL_STORAGE_GB} GB
            </span>
          </div>

          <div className="mt-3 h-3 overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full bg-teal-600 transition-all"
              style={{ width: `${usagePercentage}%` }}
            />
          </div>

          <p className="mt-2 text-xs text-gray-500">
            {usagePercentage.toFixed(2)}% of total storage used
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h2 className="font-semibold text-gray-900">
            Active Storage Providers
          </h2>

          <div className="mt-4 space-y-4">
            {activeProviders.length === 0 ? (
              <p className="text-sm text-gray-500">
                No active storage provider.
              </p>
            ) : (
              activeProviders.map((provider) => (
                <div
                  key={provider.name}
                  className="flex items-center justify-between"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {provider.name}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {files.filter((file) => file.provider === provider.name).length} files
                    </p>
                  </div>

                  <span className="rounded-full bg-green-50 px-3 py-1 text-xs text-green-700">
                    Active
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <h2 className="font-semibold text-gray-900">
          Storage by File Type
        </h2>

        <div className="mt-4 space-y-4">
          {Object.entries(fileTypes).map(([type, size]) => {
            const percentage = usedMB > 0 ? (size / usedMB) * 100 : 0;

            return (
              <div key={type}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-gray-700">{type}</span>
                  <span className="text-gray-500">
                    {formatStorage(size)}
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-teal-600"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StorageOverview;
