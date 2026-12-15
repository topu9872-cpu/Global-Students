"use client";

import React, { useEffect, useState } from "react";
import {
  FileText,
  GraduationCap,
  HelpCircle,
  Image as ImageIcon,
  MessageCircle,
  X,
} from "lucide-react";
import { Post, PostType } from "./Types/post";

const POST_TYPES: {
  id: PostType;
  label: string;
  icon: React.ComponentType<{ size?: number }>;
}[] = [
  { id: "question", label: "Question", icon: HelpCircle },
  { id: "text", label: "Discussion", icon: MessageCircle },
  { id: "study", label: "Milestone", icon: GraduationCap },
  { id: "resource", label: "Resource", icon: FileText },
  { id: "image", label: "Photo", icon: ImageIcon },
];

type CreatePostModalProps = {
  open: boolean;
  onClose: () => void;
  onCreatePost: (post: Post) => void;
};

export default function CreatePostModal({
  open,
  onClose,
  onCreatePost,
}: CreatePostModalProps) {
  const [type, setType] = useState<PostType>("question");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");
  const [tagsInput, setTagsInput] = useState("");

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

  const needsTitle =
    type === "question" || type === "study" || type === "resource";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    if (needsTitle && !title.trim()) return;

    const tags = tagsInput
      .split(",")
      .map((t) => t.trim().replace(/^#/, ""))
      .filter(Boolean);

    const newPost: Post = {
      id: Date.now(),
      type,
      author: "You",
      role: "Community Member",
      avatar: "https://i.pravatar.cc/100?img=68",
      time: "Just now",
      title: needsTitle ? title.trim() : undefined,
      content: content.trim(),
      image:
        type === "image"
          ? image.trim() ||
            "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1000"
          : undefined,
      category: type === "resource" ? "Shared Guide" : undefined,
      tags: tags.length > 0 ? tags : undefined,
      likes: 1,
      liked: true,
      comments: 0,
    };

    onCreatePost(newPost);
    setTitle("");
    setContent("");
    setImage("");
    setTagsInput("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Create Community Post"
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg space-y-4 rounded-2xl border border-(--border-color) bg-(--card-bg) p-5 shadow-2xl sm:p-6"
      >
        <div className="flex items-start justify-between gap-3 border-b border-(--border-color) pb-4">
          <div>
            <h2 className="text-lg font-bold text-(--text-primary)">
              Share with the Community
            </h2>
            <p className="mt-0.5 text-xs text-(--text-secondary)">
              Ask a question, log a study milestone, or share useful notes.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-xl p-1.5 text-(--text-secondary) hover:bg-(--bg-secondary) hover:text-(--text-primary)"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {POST_TYPES.map((item) => {
            const Icon = item.icon;
            const active = type === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setType(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? "border-(--accent-color) bg-(--bg-secondary) text-(--accent-color)"
                    : "border-(--border-color) text-(--text-secondary) hover:text-(--text-primary)"
                }`}
              >
                <Icon size={14} />
                {item.label}
              </button>
            );
          })}
        </div>

        {needsTitle && (
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-(--text-primary)">
              Title *
            </label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={
                type === "question"
                  ? "e.g., How do closures work in JavaScript?"
                  : type === "study"
                    ? "e.g., Completed 14 days of Algorithms!"
                    : "e.g., React Hooks Cheat Sheet"
              }
              className="h-11 w-full rounded-xl border border-(--border-color) bg-(--bg-primary) px-3.5 text-sm text-(--text-primary) outline-none focus:border-(--accent-color)"
            />
          </div>
        )}

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-(--text-primary)">
            Details *
          </label>
          <textarea
            required
            rows={4}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your thoughts, question, or summary..."
            className="w-full resize-none rounded-xl border border-(--border-color) bg-(--bg-primary) p-3.5 text-sm text-(--text-primary) outline-none focus:border-(--accent-color)"
          />
        </div>

        {type === "image" && (
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-(--text-primary)">
              Image URL
            </label>
            <input
              type="url"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://images.unsplash.com/..."
              className="h-11 w-full rounded-xl border border-(--border-color) bg-(--bg-primary) px-3.5 text-sm text-(--text-primary) outline-none focus:border-(--accent-color)"
            />
          </div>
        )}

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-(--text-primary)">
            Tags (comma separated)
          </label>
          <input
            type="text"
            value={tagsInput}
            onChange={(e) => setTagsInput(e.target.value)}
            placeholder="JavaScript, React, StudyTips"
            className="h-11 w-full rounded-xl border border-(--border-color) bg-(--bg-primary) px-3.5 text-sm text-(--text-primary) outline-none focus:border-(--accent-color)"
          />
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
            Publish Post
          </button>
        </div>
      </form>
    </div>
  );
}