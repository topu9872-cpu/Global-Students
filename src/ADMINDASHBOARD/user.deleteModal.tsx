
"use client";

import { AlertTriangle, Trash2, X, UserRound, Mail } from "lucide-react";
import { User } from "./types/Users";


interface DeleteUserModalProps {
  user: User | null;
  isOpen: boolean;
  onClose: () => void;
  handleDelete: (id: string | number) => void;
}

export default function DeleteUserModal({
  user,
  isOpen,
  onClose,
  handleDelete,
}: DeleteUserModalProps) {
  if (!isOpen || !user) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/40 p-4 backdrop-blur-sm">

      <div className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        {/* Warning Icon */}
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
          <AlertTriangle size={24} />
        </div>

        {/* Heading */}
        <div className="mt-5">
          <h2 className="text-lg font-semibold text-slate-800">
            Delete User Account?
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Are you sure you want to delete this user? This action may permanently remove their account and associated data.
          </p>
        </div>

        {/* User Information */}
        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E8F2EF] font-semibold text-[#087B72]">
              {user.name.charAt(0).toUpperCase()}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-800">
                {user.name}
              </p>

              <p className="mt-1 flex items-center gap-1.5 truncate text-xs text-slate-500">
                <Mail size={13} />
                {user.email}
              </p>
            </div>

          </div>

          <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3">
            <span className="text-xs text-slate-400">User Role</span>
            <span className="text-xs font-medium text-slate-700">
              {user.role}
            </span>
          </div>

          <div className="mt-2 flex items-center justify-between">
            <span className="text-xs text-slate-400">User ID</span>
            <span className="max-w-[60%] truncate text-xs font-medium text-slate-600">
              {user.id}
            </span>
          </div>

        </div>

        {/* Warning Message */}
        <div className="mt-4 flex gap-2 rounded-lg bg-red-50 p-3 text-red-700">
          <AlertTriangle size={16} className="mt-0.5 shrink-0" />

          <p className="text-xs leading-5">
            Deleting an account may affect related content, records, and activities. Make sure this action is authorized before proceeding.
          </p>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={() => handleDelete(user.id)}
            className="flex items-center justify-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-red-700"
          >
            <Trash2 size={16} />
            Delete Account
          </button>

        </div>

      </div>
    </div>
  );
}
