"use client";

import React, { useState } from "react";
import {
  FiCheck,
  FiChevronRight,
  FiKey,
  FiMail,
  FiMonitor,
  FiSmartphone,
  FiMoreVertical,
  FiLogOut,
} from "react-icons/fi";
import { FaShieldAlt, FaLock } from "react-icons/fa";
import { BsWindows } from "react-icons/bs";
import type {
  DeviceSession,
  DevicesSessionsCardProps,
  PasswordAuthCardProps,
  SecurityHeaderProps,
} from "@/DASHBOARDCOMPONENTS/Dashboard_Types.ts/Profile_Types/SecurityPage";

const SecurityHeader: React.FC<SecurityHeaderProps> = ({ lastChecked }) => (
  <div className="flex flex-col justify-between gap-4 rounded-2xl border border-(--border-color) bg-(--card-bg) p-5 shadow-sm sm:flex-row sm:items-center sm:p-6">
    <div className="flex items-start sm:items-center gap-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-(--page-bg) text-(--accent-color)">
        <FaShieldAlt className="w-6 h-6" />
      </div>
      <div>
        <h1 className="text-xl font-bold text-(--text-primary) sm:text-2xl">
          Security
        </h1>
        <p className="text-sm text-(--text-secondary)">
          Manage your password, authentication settings, and active devices to keep
          your account secure.
        </p>
      </div>
    </div>

    <div className="flex shrink-0 items-center gap-3 self-start rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-2.5 sm:self-center">
      <div className="w-7 h-7 rounded-lg bg-emerald-500 text-white flex items-center justify-center shrink-0">
        <FiCheck className="w-4 h-4 stroke-[2.5]" />
      </div>
      <div>
        <div className="text-xs font-bold text-emerald-700 leading-tight">
          Your account is secure
        </div>
        <div className="mt-0.5 text-[length:var(--font-size-11)] leading-tight text-(--text-secondary)">
          Last checked: {lastChecked}
        </div>
      </div>
    </div>
  </div>
);

const PasswordAuthCard: React.FC<PasswordAuthCardProps> = ({
  recoveryEmail,
  isEmailVerified,
  strengthLevel,
  strengthLabel,
  onChangePassword,
  onUpdateEmail,
}) => (
  <div className="rounded-2xl border border-(--border-color) bg-(--card-bg) p-5 shadow-sm sm:p-6">
    {/* Card Header */}
    <div className="flex items-center gap-3.5 border-b border-(--border-color) pb-5">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-(--page-bg) text-(--accent-color)">
        <FaLock className="w-4 h-4" />
      </div>
      <div>
        <h2 className="text-base font-bold text-(--text-primary) sm:text-lg">
          Password &amp; Authentication
        </h2>
        <p className="text-xs text-(--text-secondary) sm:text-sm">
          Update your password and recovery email.
        </p>
      </div>
    </div>

    {/* Rows */}
    <div className="divide-y divide-(--border-color)">
      {/* Change Password */}
      <div className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-(--page-bg) text-(--accent-color) sm:mt-0">
            <FiKey className="w-4 h-4" />
          </div>
          <div>
            <div className="text-sm font-semibold text-(--text-primary)">
              Change Password
            </div>
            <div className="text-xs text-(--text-secondary)">
              Use a strong password to keep your account safe.
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onChangePassword}
          className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 self-start rounded-lg bg-(--accent-color) px-4 py-2 text-xs font-semibold text-white transition hover:brightness-95 sm:self-auto"
        >
          <span>Change Password</span>
          <FiChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Account Recovery Email */}
      <div className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-(--page-bg) text-(--accent-color) sm:mt-0">
            <FiMail className="w-4 h-4" />
          </div>
          <div>
            <div className="text-sm font-semibold text-(--text-primary)">
              Account Recovery Email
            </div>
            <div className="text-xs text-(--text-secondary)">
              Get account recovery options via email if you lose access.
            </div>
            <div className="flex items-center gap-2 mt-1.5">
              <span className="text-xs font-semibold text-(--text-primary)">
                {recoveryEmail}
              </span>
              {isEmailVerified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[length:var(--font-size-11)] font-semibold text-emerald-600 dark:text-emerald-400">
                  <FiCheck className="w-3 h-3 stroke-[2.5]" />
                  Verified
                </span>
              )}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onUpdateEmail}
          className="inline-flex shrink-0 cursor-pointer items-center justify-center self-start rounded-lg border border-(--border-color) bg-(--card-bg) px-4 py-2 text-xs font-semibold text-(--text-primary) transition hover:bg-(--page-bg) sm:self-auto"
        >
          Update Email
        </button>
      </div>

      {/* Password Strength */}
      <div className="pt-4 pb-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-(--page-bg) text-(--accent-color) sm:mt-0">
            <FaShieldAlt className="w-4 h-4" />
          </div>
          <div>
            <div className="text-sm font-semibold text-(--text-primary)">
              Password Strength
            </div>
            <div className="text-xs text-(--text-secondary)">
              Your password is strong and secure.
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4].map((bar) => (
              <span
                key={bar}
                className={`h-1.5 w-7 rounded-full transition ${
                  bar <= strengthLevel ? "bg-emerald-500" : "bg-(--border-color)"
                }`}
              />
            ))}
          </div>
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
            {strengthLabel}
          </span>
        </div>
      </div>
    </div>
  </div>
);

const DevicesSessionsCard: React.FC<DevicesSessionsCardProps> = ({
  devices,
  onRevokeDevice,
  onLogoutAllOthers,
}) => {
  const renderDeviceIcon = (iconType: DeviceSession["iconType"]): React.ReactNode => {
    switch (iconType) {
      case "windows":
        return <BsWindows className="w-4 h-4 text-(--accent-color)" />;
      case "android":
        return <FiSmartphone className="w-4 h-4 text-(--accent-color)" />;
      case "mac":
        return <FiMonitor className="w-4 h-4 text-(--accent-color)" />;
      default:
        return <FiMonitor className="w-4 h-4 text-(--accent-color)" />;
    }
  };

  return (
    <div className="rounded-2xl border border-(--border-color) bg-(--card-bg) p-5 shadow-sm sm:p-6">
      {/* Card Header */}
      <div className="flex items-center justify-between gap-3 border-b border-(--border-color) pb-4">
        <div className="flex items-center gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-(--page-bg) text-(--accent-color)">
            <FiMonitor className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-(--text-primary) sm:text-lg">
              Devices &amp; Sessions
            </h2>
            <p className="text-xs text-(--text-secondary) sm:text-sm">
              Manage your active devices and sessions.
            </p>
          </div>
        </div>

        <span className="shrink-0 rounded-full border border-(--border-color) bg-(--page-bg) px-3 py-1 text-xs font-semibold text-(--accent-color)">
          {devices.length} {devices.length === 1 ? "Device" : "Devices"}
        </span>
      </div>

      {/* Device List */}
      <div className="divide-y divide-(--border-color)">
        {devices.map((device) => (
          <div
            key={device.id}
            className="flex items-center justify-between gap-3 py-4"
          >
            <div className="flex min-w-0 items-center gap-3.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-(--border-color) bg-(--page-bg)">
                {renderDeviceIcon(device.iconType)}
              </div>

              <div className="min-w-0">
                <div className="flex truncate items-center gap-1.5 text-sm font-semibold text-(--text-primary)">
                  <span>{device.name}</span>
                  <span className="text-(--text-secondary)">•</span>
                  <span className="font-medium text-(--text-primary)">
                    {device.browser}
                  </span>
                </div>

                <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-(--text-secondary)">
                  <span
                    className={`inline-flex items-center gap-1 font-medium ${
                      device.isCurrent ? "text-emerald-600 dark:text-emerald-400" : "text-(--text-secondary)"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        device.isCurrent ? "bg-emerald-500" : "bg-(--text-secondary)"
                      }`}
                    />
                    {device.statusText}
                  </span>
                  <span>•</span>
                  <span>{device.location}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {device.isCurrent ? (
                <span className="rounded-lg bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  This Device
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => onRevokeDevice(device.id)}
                  className="cursor-pointer rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-1.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-500/20 dark:text-rose-400"
                >
                  Revoke
                </button>
              )}

              <button
                type="button"
                aria-label={`More options for ${device.name}`}
                className="cursor-pointer rounded-lg p-1.5 text-(--text-secondary) transition hover:bg-(--page-bg) hover:text-(--text-primary)"
              >
                <FiMoreVertical className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Action */}
      {devices.some((d) => !d.isCurrent) && (
        <button
          type="button"
          onClick={onLogoutAllOthers}
          className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-500/20 dark:text-rose-400 sm:text-sm"
        >
          <FiLogOut className="w-4 h-4" />
          <span>Log Out From All Other Devices</span>
        </button>
      )}
    </div>
  );
};

const SecurityPage: React.FC = () => {
  const [devices, setDevices] = useState<DeviceSession[]>([
    {
      id: "dev-1",
      name: "Windows PC",
      browser: "Chrome",
      statusText: "Active now",
      location: "Dhaka, Bangladesh",
      isCurrent: true,
      iconType: "windows",
    },
    {
      id: "dev-2",
      name: "Android Phone",
      browser: "Chrome",
      statusText: "Last active: 2 hours ago",
      location: "Khulna, Bangladesh",
      iconType: "android",
    },
    {
      id: "dev-3",
      name: "MacBook",
      browser: "Safari",
      statusText: "Last active: 1 day ago",
      location: "Singapore",
      iconType: "mac",
    },
  ]);

  const handleRevokeDevice = (deviceId: string): void => {
    setDevices((prev) => prev.filter((d) => d.id !== deviceId));
  };

  const handleLogoutAllOthers = (): void => {
    setDevices((prev) => prev.filter((d) => d.isCurrent));
  };

  const handleAction = (action: string): void => {
    console.log("Security action:", action);
  };

  return (
    <div className="min-h-screen bg-(--page-bg) p-4 text-(--text-primary) transition-colors md:p-6">
      <div className="max-w-5xl mx-auto space-y-5">
        <SecurityHeader lastChecked="2 hours ago" />

        <PasswordAuthCard
          recoveryEmail="t***@gmail.com"
          isEmailVerified={true}
          strengthLevel={4}
          strengthLabel="Strong"
          onChangePassword={() => handleAction("change-password")}
          onUpdateEmail={() => handleAction("update-email")}
        />

        <DevicesSessionsCard
          devices={devices}
          onRevokeDevice={handleRevokeDevice}
          onLogoutAllOthers={handleLogoutAllOthers}
        />
      </div>
    </div>
  );
};

export default SecurityPage;