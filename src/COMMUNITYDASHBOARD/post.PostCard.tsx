"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Bookmark,
  Check,
  FileText,
  GraduationCap,
  Heart,
  HelpCircle,
  Image as ImageIcon,
  MessageCircle,
  MoreHorizontal,
  Share2,
  Sparkles,
  Trash2,
} from "lucide-react";
import { Post, PostType } from "./Types/post";

const TYPE_META: Record<
  PostType,
  { label: string; icon: React.ComponentType<{ size?: number }> }
> = {
  question: { label: "Question", icon: HelpCircle },
  text: { label: "Discussion", icon: MessageCircle },
  image: { label: "Workspace", icon: ImageIcon },
  study: { label: "Milestone", icon: GraduationCap },
  resource: { label: "Resource", icon: FileText },
};

type PostCardProps = {
  post: Post;
  isCopied: boolean;
  onToggleLike: (id: number) => void;
  onToggleSave: (id: number) => void;
  onOpenComments: (id: number) => void;
  onShare: (post: Post) => void;
  onDeletePost?: (id: number) => void;
  onSelectTag?: (tag: string) => void;
};

export default function PostCard({
  post,
  isCopied,
  onToggleLike,
  onToggleSave,
  onOpenComments,
  onShare,
  onDeletePost,
  onSelectTag,
}: PostCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const TypeIcon = TYPE_META[post.type].icon;

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutsideClick = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", handleOutsideClick);
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-(--border-color) bg-(--card-bg) p-4 shadow-2xs transition-all hover:border-(--accent-color)/40 hover:shadow-md">
      <div>
        {/* Header */}
        <div className="flex items-start justify-between gap-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <Image
              src={post.avatar}
              alt={post.author}
              width={36}
              height={36}
              unoptimized
              className="size-9 shrink-0 rounded-full object-cover ring-1 ring-(--border-color)"
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-(--text-primary)">
                {post.author}
              </p>
              <p className="truncate text-[11px] text-(--text-secondary)">
                {post.time}
              </p>
            </div>
          </div>

          <div className="relative flex shrink-0 items-center gap-1" ref={menuRef}>
            <span className="inline-flex items-center gap-1 rounded-full bg-(--bg-secondary) px-2.5 py-0.5 text-[11px] font-semibold text-(--accent-color)">
              <TypeIcon size={12} />
              {TYPE_META[post.type].label}
            </span>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="More options"
              aria-expanded={menuOpen}
              className="rounded-lg p-1 text-(--text-secondary) transition-colors hover:bg-(--bg-secondary) hover:text-(--text-primary)"
            >
              <MoreHorizontal size={16} />
            </button>

            {menuOpen && (
              <div
                role="menu"
                className="absolute right-0 top-8 z-20 w-36 rounded-xl border border-(--border-color) bg-(--card-bg) p-1 shadow-lg"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onToggleSave(post.id);
                    setMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-medium text-(--text-primary) hover:bg-(--bg-secondary)"
                >
                  <Bookmark size={13} />
                  {post.saved ? "Unsave post" : "Save post"}
                </button>
                {onDeletePost && (
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      onDeletePost(post.id);
                      setMenuOpen(false);
                    }}
                    className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-medium text-red-500 hover:bg-red-500/10"
                  >
                    <Trash2 size={13} />
                    Delete post
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="mt-3.5 space-y-2.5">
          {post.type === "question" && (
            <div className="rounded-xl border border-(--border-color) bg-(--bg-secondary)/50 p-3">
              <h2 className="line-clamp-2 text-sm font-bold leading-snug text-(--text-primary)">
                {post.title}
              </h2>
              <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-(--text-secondary)">
                {post.content}
              </p>
            </div>
          )}

          {post.type === "text" && (
            <p className="line-clamp-4 whitespace-pre-line text-xs leading-relaxed text-(--text-primary) sm:text-[13px]">
              {post.content}
            </p>
          )}

          {post.type === "image" && (
            <>
              <p className="line-clamp-2 text-xs leading-relaxed text-(--text-primary)">
                {post.content}
              </p>
              {post.image && (
                <div className="overflow-hidden rounded-xl border border-(--border-color) bg-(--bg-secondary)">
                  <img
                    src={post.image}
                    alt={post.title || post.content}
                    className="h-40 w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                  />
                </div>
              )}
            </>
          )}

          {post.type === "study" && (
            <div className="rounded-xl border border-(--border-color) bg-(--bg-secondary) p-3">
              <div className="flex items-center gap-1 text-[11px] font-semibold text-(--accent-color)">
                <Sparkles size={13} />
                <span>Study Milestone</span>
              </div>
              <h2 className="mt-1 line-clamp-2 text-sm font-bold text-(--text-primary)">
                {post.title}
              </h2>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-(--text-secondary)">
                {post.content}
              </p>
            </div>
          )}

          {post.type === "resource" && (
            <div className="flex items-start gap-2.5 rounded-xl border border-(--border-color) bg-(--bg-secondary) p-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-(--card-bg) text-(--accent-color)">
                <FileText size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-1">
                  <h2 className="line-clamp-1 text-xs font-bold text-(--text-primary)">
                    {post.title}
                  </h2>
                  <ArrowUpRight
                    size={14}
                    className="shrink-0 text-(--text-secondary)"
                  />
                </div>
                {post.category && (
                  <p className="mt-0.5 text-[10px] font-medium text-(--accent-color)">
                    {post.category}
                  </p>
                )}
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-(--text-secondary)">
                  {post.content}
                </p>
              </div>
            </div>
          )}

          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {post.tags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => onSelectTag?.(tag)}
                  className="rounded-md bg-(--bg-secondary) px-2 py-0.5 text-[11px] font-medium text-(--text-secondary) transition-colors hover:text-(--accent-color)"
                >
                  #{tag.replaceAll(" ", "")}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-3.5 flex items-center justify-between border-t border-(--border-color) pt-2.5">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onToggleLike(post.id)}
            className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium transition-colors ${
              post.liked
                ? "bg-red-500/10 font-semibold text-red-500"
                : "text-(--text-secondary) hover:bg-(--bg-secondary) hover:text-red-500"
            }`}
          >
            <Heart size={15} fill={post.liked ? "currentColor" : "none"} />
            <span>{post.likes}</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenComments(post.id)}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-(--text-secondary) transition-colors hover:bg-(--bg-secondary) hover:text-(--accent-color)"
          >
            <MessageCircle size={15} />
            <span>{post.comments}</span>
          </button>

          <button
            type="button"
            onClick={() => onShare(post)}
            aria-label="Share post"
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-(--text-secondary) transition-colors hover:bg-(--bg-secondary) hover:text-(--accent-color)"
          >
            {isCopied ? (
              <>
                <Check size={15} className="text-emerald-600" />
                <span className="text-[11px] font-semibold text-emerald-600">
                  Copied
                </span>
              </>
            ) : (
              <Share2 size={15} />
            )}
          </button>
        </div>

        <button
          type="button"
          onClick={() => onToggleSave(post.id)}
          aria-label="Bookmark post"
          className={`rounded-lg p-1.5 transition-colors ${
            post.saved
              ? "bg-(--bg-secondary) text-(--accent-color)"
              : "text-(--text-secondary) hover:bg-(--bg-secondary) hover:text-(--accent-color)"
          }`}
        >
          <Bookmark size={16} fill={post.saved ? "currentColor" : "none"} />
        </button>
      </div>
    </article>
  );
}