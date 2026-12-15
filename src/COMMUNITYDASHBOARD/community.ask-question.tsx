
"use client";

import { useState } from "react";
import {
  X,
  ChevronDown,
  Globe,
  Users,
  HelpCircle,
  Plus,
  Hash,
  Tag,
} from "lucide-react";

type Visibility = "Public" | "Followers";

type AskQuestionModalProps = {
  open: boolean;
  onClose: () => void;
  onSubmit?: (question: {
    title: string;
    description: string;
    category: string;
    tags: string[];
    visibility: Visibility;
  }) => void;
};

const categories = [
  "Programming",
  "Technology",
  "Science",
  "Mathematics",
  "Education",
  "Career",
  "Business",
  "Other",
];

const visibilityOptions = [
  { value: "Public" as const, icon: Globe, description: "Anyone can answer" },
  { value: "Followers" as const, icon: Users, description: "Your followers only" },
];

export default function AskQuestionModal({
  open,
  onClose,
  onSubmit,
}: AskQuestionModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [visibility, setVisibility] = useState<Visibility>("Public");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [showVisibility, setShowVisibility] = useState(false);

  if (!open) return null;

  const addTag = () => {
    const tag = tagInput.trim().replace(/^#/, "").toLowerCase();

    if (!tag || tags.includes(tag) || tags.length >= 5) return;

    setTags((prev) => [...prev, tag]);
    setTagInput("");
  };

  const removeTag = (tag: string) => {
    setTags((prev) => prev.filter((item) => item !== tag));
  };

  const handleSubmit = () => {
    if (!title.trim() || !description.trim() || !category) return;

    onSubmit?.({
      title: title.trim(),
      description: description.trim(),
      category,
      tags,
      visibility,
    });

    setTitle("");
    setDescription("");
    setCategory("");
    setVisibility("Public");
    setTags([]);
    setTagInput("");
    setShowVisibility(false);
    onClose();
  };

  const SelectedIcon =
    visibilityOptions.find((item) => item.value === visibility)?.icon ?? Globe;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="ask-question-title"
        className="flex max-h-[92vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-(--border-color) bg-(--card-bg) shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-(--border-color) px-5 py-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#17464C]/10 text-[#17464C]">
                <HelpCircle size={19} />
              </div>
              <div>
                <h2
                  id="ask-question-title"
                  className="text-lg font-bold text-(--text-primary)"
                >
                  Ask a Question
                </h2>
                <p className="text-xs text-(--text-secondary)">
                  Get help from the community.
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-(--bg-secondary) text-(--text-secondary) transition hover:text-(--text-primary)"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="space-y-5 overflow-y-auto px-5 py-5">
          {/* User and Visibility */}
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#17464C] text-sm font-bold text-white">
              MH
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-(--text-primary)">
                Your Name
              </p>

              <div className="relative mt-1">
                <button
                  type="button"
                  onClick={() => setShowVisibility(!showVisibility)}
                  className="flex items-center gap-1.5 rounded-md border border-(--border-color) bg-(--bg-secondary) px-2.5 py-1 text-xs font-medium text-(--text-secondary)"
                >
                  <SelectedIcon size={12} />
                  {visibility}
                  <ChevronDown size={12} />
                </button>

                {showVisibility && (
                  <div className="absolute left-0 top-full z-30 mt-2 w-64 rounded-xl border border-(--border-color) bg-(--card-bg) p-1 shadow-xl">
                    {visibilityOptions.map((option) => {
                      const Icon = option.icon;

                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => {
                            setVisibility(option.value);
                            setShowVisibility(false);
                          }}
                          className="flex w-full items-center gap-3 rounded-lg p-3 text-left transition hover:bg-(--bg-secondary)"
                        >
                          <Icon size={17} className="text-(--text-secondary)" />
                          <span>
                            <span className="block text-sm font-semibold text-(--text-primary)">
                              {option.value}
                            </span>
                            <span className="block text-xs text-(--text-secondary)">
                              {option.description}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Question Title */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-sm font-semibold text-(--text-primary)">
                Question title <span className="text-red-500">*</span>
              </label>
              <span className="text-xs text-(--text-secondary)">
                {title.length}/150
              </span>
            </div>

            <input
              type="text"
              value={title}
              maxLength={150}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What would you like to know?"
              className="w-full rounded-xl border border-(--border-color) bg-(--bg-secondary) px-4 py-3 text-sm text-(--text-primary) outline-none transition placeholder:text-(--text-secondary) focus:border-[#17464C]"
            />
          </div>

          {/* Description */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-sm font-semibold text-(--text-primary)">
                Details <span className="text-red-500">*</span>
              </label>
              <span className="text-xs text-(--text-secondary)">
                {description.length}/3000
              </span>
            </div>

            <textarea
              value={description}
              maxLength={3000}
              onChange={(e) => setDescription(e.target.value)}
              rows={5}
              placeholder="Explain your question. Add context and what you've already tried..."
              className="w-full resize-y rounded-xl border border-(--border-color) bg-(--bg-secondary) px-4 py-3 text-sm leading-6 text-(--text-primary) outline-none transition placeholder:text-(--text-secondary) focus:border-[#17464C]"
            />
          </div>

          {/* Category */}
<div>
  <label className="mb-2 block text-sm font-semibold text-(--text-primary)">
    Category <span className="text-red-500">*</span>
  </label>

  <input
    type="text"
    value={category}
    onChange={(e) => setCategory(e.target.value)}
    placeholder="e.g. Programming, Science, Career..."
    maxLength={50}
    className="w-full rounded-xl border border-(--border-color) bg-(--bg-secondary) px-4 py-3 text-sm text-(--text-primary) outline-none transition placeholder:text-(--text-secondary) focus:border-[#17464C]"
  />
</div>

          {/* Tags */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm font-semibold text-(--text-primary)">
                <Tag size={15} />
                Tags
              </label>
              <span className="text-xs text-(--text-secondary)">
                Up to 5 tags
              </span>
            </div>

            <div className="flex flex-wrap gap-2 rounded-xl border border-(--border-color) bg-(--bg-secondary) p-3">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="flex items-center gap-1.5 rounded-lg bg-[#17464C]/10 px-2.5 py-1.5 text-xs font-medium text-(--text-primary)"
                >
                  #{tag}
                  <button
                    type="button"
                    onClick={() => removeTag(tag)}
                    aria-label={`Remove ${tag} tag`}
                  >
                    <X size={12} />
                  </button>
                </span>
              ))}

              {tags.length < 5 && (
                <div className="flex min-w-0 flex-1 items-center gap-2">
                  <Hash size={15} className="text-(--text-secondary)" />
                  <input
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addTag();
                      }
                    }}
                    placeholder="Add a tag..."
                    className="min-w-0 flex-1 bg-transparent text-sm text-(--text-primary) outline-none placeholder:text-(--text-secondary)"
                  />
                  <button
                    type="button"
                    onClick={addTag}
                    disabled={!tagInput.trim()}
                    className="flex h-7 w-7 items-center justify-center rounded-lg bg-(--card-bg) text-(--text-secondary) transition hover:text-[#17464C] disabled:opacity-40"
                  >
                    <Plus size={15} />
                  </button>
                </div>
              )}
            </div>

            <p className="mt-1.5 text-xs text-(--text-secondary)">
              Add relevant tags to help people discover your question.
            </p>
          </div>

          {/* Preview */}
          {(title.trim() || description.trim()) && (
            <div className="rounded-xl border border-(--border-color) p-4">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-(--text-secondary)">
                Question preview
              </p>

              {category && (
                <span className="mb-2 inline-block rounded-md bg-(--bg-secondary) px-2 py-1 text-xs text-(--text-secondary)">
                  {category}
                </span>
              )}

              <h3 className="text-sm font-bold text-(--text-primary)">
                {title || "Your question title"}
              </h3>

              <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-(--text-secondary)">
                {description || "Your question details will appear here."}
              </p>

              {tags.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium text-[#17464C]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-(--border-color) bg-(--card-bg) p-5">
          <button
            type="button"
            disabled={!title.trim() || !description.trim() || !category}
            onClick={handleSubmit}
            className="w-full rounded-xl bg-[#17464C] py-3 text-sm font-semibold text-white transition hover:bg-[#10383D] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Publish Question
          </button>
        </div>
      </div>
    </div>
  );
}
