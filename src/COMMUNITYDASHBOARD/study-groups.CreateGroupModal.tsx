"use client";

import React, { useEffect, useState } from "react";
import { Check, Globe, Lock, Upload, X } from "lucide-react";
import { StudyGroup } from "./Types/study-groups";

type CreateGroupModalProps = {
  open: boolean;
  onClose: () => void;
  onCreateGroup: (group: StudyGroup) => void;
};

export default function CreateGroupModal({
  open,
  onClose,
  onCreateGroup,
}: CreateGroupModalProps) {
  const [form, setForm] = useState({
    name: "",
    description: "",
    category: "",
    visibility: "Public" as "Public" | "Private",
    image: "",
    weeklyGoal: "",
  });

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleCoverFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setForm((prev) => ({ ...prev, image: objectUrl }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.description.trim()) return;

    const newGroup: StudyGroup = {
      id: Date.now(),
      name: form.name.trim(),
      description: form.description.trim(),
      category: form.category.trim() || "General",
      members: 1,
      visibility: form.visibility,
      image:
        form.image.trim() ||
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700",
      joined: true,
      owner: "You",
    };

    onCreateGroup(newGroup);
    setForm({
      name: "",
      description: "",
      category: "",
      visibility: "Public",
      image: "",
      weeklyGoal: "",
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/55 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Create Study Group"
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="my-auto w-full max-w-lg space-y-4 rounded-2xl border border-(--border-color) bg-(--card-bg) p-5 shadow-2xl sm:p-6"
      >
        <div className="flex items-start justify-between gap-4 border-b border-(--border-color) pb-4">
          <div>
            <h2 className="text-lg font-bold text-(--text-primary)">
              Start a Study Group
            </h2>
            <p className="mt-0.5 text-xs text-(--text-secondary)">
              Set a topic, visibility, and weekly focus for your peers.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close create group modal"
            className="rounded-xl p-1.5 text-(--text-secondary) transition-colors hover:bg-(--bg-secondary) hover:text-(--text-primary)"
          >
            <X size={19} />
          </button>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-(--text-primary)">
            Group Name *
          </label>
          <input
            required
            maxLength={60}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="science, english, technology"
            className="h-11 w-full rounded-xl border border-(--border-color) bg-(--bg-primary) px-3.5 text-sm text-(--text-primary) outline-none focus:border-(--accent-color)"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-(--text-primary)">
            Description *
          </label>
          <textarea
            required
            maxLength={250}
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="What will members practice or build together?"
            className="w-full resize-none rounded-xl border border-(--border-color) bg-(--bg-primary) p-3.5 text-sm text-(--text-primary) outline-none focus:border-(--accent-color)"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-(--text-primary)">
              Category
            </label>
            <input
              type="text"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              placeholder="e.g. Backend, AI, Math"
              className="h-11 w-full rounded-xl border border-(--border-color) bg-(--bg-primary) px-3.5 text-sm text-(--text-primary) outline-none focus:border-(--accent-color)"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-semibold text-(--text-primary)">
              Group Visibility
            </label>
            <div className="grid grid-cols-2 gap-3">
              {(["Public", "Private"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setForm({ ...form, visibility: item })}
                  className={`flex items-center gap-2 rounded-xl border p-3 text-sm transition-colors ${
                    form.visibility === item
                      ? "border-(--accent-color) bg-(--bg-secondary) font-medium text-(--text-primary)"
                      : "border-(--border-color) text-(--text-secondary)"
                  }`}
                >
                  {item === "Public" ? <Globe size={16} /> : <Lock size={16} />}
                  {item}
                  {form.visibility === item && (
                    <Check size={15} className="ml-auto text-(--accent-color)" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-(--text-primary)">
            Cover Image (upload or paste URL)
          </label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
              placeholder="https://... or upload an image"
              className="h-11 flex-1 rounded-xl border border-(--border-color) bg-(--bg-primary) px-3.5 text-sm text-(--text-primary) outline-none focus:border-(--accent-color)"
            />
            <label className="inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-xl border border-(--border-color) bg-(--bg-secondary) px-3.5 text-xs font-semibold text-(--text-primary) hover:opacity-90">
              <Upload size={15} />
              <span>Upload</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleCoverFileChange}
                className="hidden"
              />
            </label>
          </div>
          {form.image && (
            <div className="mt-2 h-24 w-full overflow-hidden rounded-xl border border-(--border-color)">
              <img
                src={form.image}
                alt="Cover preview"
                className="h-full w-full object-cover"
              />
            </div>
          )}
        </div>

        <div className="flex justify-end gap-2 border-t border-(--border-color) pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-(--border-color) px-4 py-2.5 text-xs font-semibold text-(--text-secondary) hover:bg-(--bg-secondary)"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-xl bg-(--accent-color) px-5 py-2.5 text-xs font-semibold text-white hover:opacity-90"
          >
            Create Group
          </button>
        </div>
      </form>
    </div>
  );
}