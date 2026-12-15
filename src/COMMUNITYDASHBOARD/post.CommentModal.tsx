"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { CornerDownRight, Send, ThumbsUp, X } from "lucide-react";
import { CommentNode, Post } from "./Types/post";

export function toggleCommentLike(
  items: CommentNode[],
  commentId: string,
): CommentNode[] {
  return items.map((c) => {
    if (c.id === commentId) {
      const nextLiked = !c.likedByMe;
      return {
        ...c,
        likedByMe: nextLiked,
        likes: nextLiked ? c.likes + 1 : Math.max(0, c.likes - 1),
      };
    }
    if (c.replies.length > 0) {
      return { ...c, replies: toggleCommentLike(c.replies, commentId) };
    }
    return c;
  });
}

export function appendCommentReply(
  items: CommentNode[],
  parentId: string,
  reply: CommentNode,
): CommentNode[] {
  return items.map((c) => {
    if (c.id === parentId) {
      return { ...c, replies: [...c.replies, reply] };
    }
    if (c.replies.length > 0) {
      return { ...c, replies: appendCommentReply(c.replies, parentId, reply) };
    }
    return c;
  });
}

function CommentRow({
  comment,
  depth = 0,
  onLike,
  onReply,
}: {
  comment: CommentNode;
  depth?: number;
  onLike: (commentId: string) => void;
  onReply: (parentId: string, text: string) => void;
}) {
  const [replyOpen, setReplyOpen] = useState(false);
  const [replyText, setReplyText] = useState("");

  const submitReply = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = replyText.trim();
    if (!trimmed) return;
    onReply(comment.id, trimmed);
    setReplyText("");
    setReplyOpen(false);
  };

  return (
    <div
      className={
        depth > 0 ? "ml-7 mt-2.5 border-l-2 border-(--border-color) pl-3" : "mt-3.5"
      }
    >
      <div className="flex items-start gap-2.5">
        <Image
          src={comment.avatar}
          alt={comment.author}
          width={30}
          height={30}
          className="mt-0.5 size-7 shrink-0 rounded-full object-cover"
        />
        <div className="min-w-0 flex-1">
          <div className="rounded-2xl bg-(--bg-secondary) px-3.5 py-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-(--text-primary)">
                {comment.author}
              </span>
              <span className="text-[11px] text-(--text-secondary)">
                {comment.timeAgo}
              </span>
            </div>
            <p className="mt-1 wrap-break-word text-xs leading-relaxed text-(--text-primary)">
              {comment.text}
            </p>
          </div>

          <div className="mt-1 flex items-center gap-3 px-2 text-[11px] font-medium text-(--text-secondary)">
            <button
              type="button"
              onClick={() => onLike(comment.id)}
              className={`hover:underline ${
                comment.likedByMe ? "font-bold text-(--accent-color)" : ""
              }`}
            >
              {comment.likedByMe ? "Liked" : "Like"}
            </button>
            <button
              type="button"
              onClick={() => setReplyOpen((v) => !v)}
              className="hover:underline"
            >
              Reply
            </button>
            {comment.likes > 0 && (
              <span className="inline-flex items-center gap-1">
                <ThumbsUp className="size-3 text-(--accent-color)" />
                {comment.likes}
              </span>
            )}
          </div>

          {replyOpen && (
            <form
              onSubmit={submitReply}
              className="mt-2 flex items-center gap-1.5"
            >
              <CornerDownRight className="size-3.5 shrink-0 text-(--text-secondary)" />
              <input
                type="text"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder={`Reply to ${comment.author}...`}
                autoFocus
                className="flex-1 rounded-full border border-(--border-color) bg-(--card-bg) px-3 py-1.5 text-xs text-(--text-primary) outline-none focus:border-(--accent-color)"
              />
              <button
                type="submit"
                className="rounded-full bg-(--accent-color) px-3 py-1.5 text-[11px] font-semibold text-white"
              >
                Reply
              </button>
            </form>
          )}
        </div>
      </div>

      {comment.replies.length > 0 && (
        <div className="space-y-1.5">
          {comment.replies.map((child) => (
            <CommentRow
              key={child.id}
              comment={child}
              depth={depth + 1}
              onLike={onLike}
              onReply={onReply}
            />
          ))}
        </div>
      )}
    </div>
  );
}

type CommentModalProps = {
  post: Post | null;
  comments: CommentNode[];
  onClose: () => void;
  onAddComment: (text: string) => void;
  onLikeComment: (commentId: string) => void;
  onReplyComment: (parentId: string, text: string) => void;
};

export default function CommentModal({
  post,
  comments,
  onClose,
  onAddComment,
  onLikeComment,
  onReplyComment,
}: CommentModalProps) {
  const [newCommentText, setNewCommentText] = useState("");

  useEffect(() => {
    if (!post) return;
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
  }, [post, onClose]);

  if (!post) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newCommentText.trim();
    if (!trimmed) return;
    onAddComment(trimmed);
    setNewCommentText("");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Post comments"
    >
      <div
        className="flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-(--border-color) bg-(--card-bg) shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-(--border-color) px-5 py-4">
          <div className="min-w-0">
            <h3 className="text-base font-bold text-(--text-primary)">
              {post.author}&apos;s Discussion
            </h3>
            <p className="mt-0.5 line-clamp-1 text-xs text-(--text-secondary)">
              {post.title || post.content}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close comments"
            className="flex size-8 shrink-0 items-center justify-center rounded-full bg-(--bg-secondary) text-(--text-secondary) transition-colors hover:text-(--text-primary)"
          >
            <X size={16} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-3">
          {comments.length === 0 ? (
            <p className="py-12 text-center text-xs text-(--text-secondary)">
              No replies yet. Start the conversation below.
            </p>
          ) : (
            comments.map((c) => (
              <CommentRow
                key={c.id}
                comment={c}
                onLike={onLikeComment}
                onReply={onReplyComment}
              />
            ))
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2.5 border-t border-(--border-color) bg-(--bg-secondary) px-5 py-3.5"
        >
          <Image
            src="https://i.pravatar.cc/100?img=68"
            alt="Your avatar"
            width={32}
            height={32}
            className="size-8 shrink-0 rounded-full object-cover"
          />
          <div className="flex flex-1 items-center rounded-full border border-(--border-color) bg-(--card-bg) px-3.5 py-2">
            <input
              type="text"
              value={newCommentText}
              onChange={(e) => setNewCommentText(e.target.value)}
              placeholder="Write a helpful reply..."
              className="w-full bg-transparent text-xs text-(--text-primary) outline-none placeholder:text-(--text-secondary)"
            />
            <button
              type="submit"
              aria-label="Send comment"
              disabled={!newCommentText.trim()}
              className="ml-2 inline-flex items-center justify-center rounded-full bg-(--accent-color) p-1.5 text-white transition-opacity disabled:opacity-40"
            >
              <Send size={14} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}