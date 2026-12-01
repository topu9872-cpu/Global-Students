
"use client";

import { LogOut, X, ShieldCheck } from "lucide-react";

interface LogoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LogoutModal({
  isOpen,
  onClose,
}: LogoutModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-[400px] rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <X size={19} />
        </button>

        {/* Icon */}
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400">
          <LogOut size={26} />
        </div>

        {/* Content */}
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          Logout Confirmation
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
          Are you sure you want to log out of your Global Students account?
          You will need to sign in again to access your account.
        </p>

        {/* Security Note */}
        <div className="mt-5 flex items-center gap-2 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70">
          <ShieldCheck
            size={18}
            className="shrink-0 text-teal-600 dark:text-teal-400"
          />
          <span className="text-xs text-slate-600 dark:text-slate-300">
            Your account and personal data will remain safe.
          </span>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Cancel
          </button>

          <button
            className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            Yes, Logout
          </button>
        </div>
      </div>
    </div>
  );
}
