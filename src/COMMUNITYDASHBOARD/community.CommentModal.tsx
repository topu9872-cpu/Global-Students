"use client";

import React, { useEffect, useState } from "react";
import { ThumbsUp, Send, CornerDownRight, X } from "lucide-react";

export interface CommentItem {
  id: string;
  author: string;
  avatar: string;
  text: string;
  timeAgo: string;
  likes: number;
  likedByMe: boolean;
  replies: CommentItem[];
}

function toggleCommentLikeTree(
  items: CommentItem[],
  targetId: string,
): CommentItem[] {
  return items.map((c) => {
    if (c.id === targetId) {
      const nextLiked = !c.likedByMe;
      return {
        ...c,
        likedByMe: nextLiked,
        likes: nextLiked ? c.likes + 1 : Math.max(0, c.likes - 1),
      };
    }
    if (c.replies.length > 0) {
      return { ...c, replies: toggleCommentLikeTree(c.replies, targetId) };
    }
    return c;
  });
}

function addReplyTree(
  items: CommentItem[],
  parentId: string,
  newReply: CommentItem,
): CommentItem[] {
  return items.map((c) => {
    if (c.id === parentId) {
      return { ...c, replies: [...c.replies, newReply] };
    }
    if (c.replies.length > 0) {
      return { ...c, replies: addReplyTree(c.replies, parentId, newReply) };
    }
    return c;
  });
}

function CommentThread({
  comment,
  depth = 0,
  onLikeComment,
  onReplyComment,
}: {
  comment: CommentItem;
  depth?: number;
  onLikeComment: (commentId: string) => void;
  onReplyComment: (parentCommentId: string, text: string) => void;
}) {
  const [replyOpen, setReplyOpen] = useState(false);
  const [replyText, setReplyText] = useState("");

  const handleReplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = replyText.trim();
    if (!trimmed) return;
    onReplyComment(comment.id, trimmed);
    setReplyText("");
    setReplyOpen(false);
  };

  return (
    <div
      className={
        depth > 0 ? "ml-8 mt-2.5 border-l-2 border-slate-200 pl-3" : "mt-3.5"
      }
    >
      <div className="flex items-start gap-2.5">
        <img
          src={comment.avatar}
          alt={comment.author}
          className="h-7 w-7 shrink-0 rounded-full bg-slate-200 object-cover mt-0.5"
        />
        <div className="min-w-0 flex-1">
          <div className="rounded-2xl bg-slate-100 px-3.5 py-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-900">
                {comment.author}
              </span>
              <span className="text-[11px] text-slate-400">
                {comment.timeAgo}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-700 leading-relaxed wrap-break-word">
              {comment.text}
            </p>
          </div>

          <div className="mt-1 flex items-center gap-3 px-2 text-[11px] font-medium text-slate-500">
            <button
              type="button"
              onClick={() => onLikeComment(comment.id)}
              className={`hover:underline ${
                comment.likedByMe ? "font-bold text-[#17464C]" : ""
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
              <span className="inline-flex items-center gap-1 text-slate-500">
                <ThumbsUp className="h-3 w-3 text-[#17464C]" />
                {comment.likes}
              </span>
            )}
          </div>

          {replyOpen && (
            <form
              onSubmit={handleReplySubmit}
              className="mt-2 flex items-center gap-1.5"
            >
              <CornerDownRight className="h-3.5 w-3.5 text-slate-400 shrink-0" />
              <input
                type="text"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder={`Reply to ${comment.author}...`}
                autoFocus
                className="flex-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-800 outline-none focus:border-[#17464C]"
              />
              <button
                type="submit"
                className="rounded-full bg-[#17464C] px-3 py-1.5 text-[11px] font-medium text-white hover:bg-[#11353A]"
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
            <CommentThread
              key={child.id}
              comment={child}
              depth={depth + 1}
              onLikeComment={onLikeComment}
              onReplyComment={onReplyComment}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function CommentModal({
  isOpen,
  onClose,
  postTitle,
  postSubtitle,
  comments,
  setComments,
  placeholder = "Write a comment...",
}: {
  isOpen: boolean;
  onClose: () => void;
  postTitle: string;
  postSubtitle?: string;
  comments: CommentItem[];
  setComments: React.Dispatch<React.SetStateAction<CommentItem[]>>;
  placeholder?: string;
}) {
  const [newComment, setNewComment] = useState("");

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleAddTopComment = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newComment.trim();
    if (!trimmed) return;

    setComments((prev) => [
      ...prev,
      {
        id: `c-${Date.now()}`,
        author: "You",
        avatar: "https://i.pravatar.cc/100?img=68",
        text: trimmed,
        timeAgo: "Just now",
        likes: 0,
        likedByMe: false,
        replies: [],
      },
    ]);
    setNewComment("");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Comments modal"
    >
      <div
        className="flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-5 py-4">
          <div className="min-w-0">
            <h3 className="text-base font-bold text-slate-900">Comments</h3>
            <p className="mt-0.5 truncate text-xs text-slate-500">
              {postSubtitle ? `${postSubtitle} · ` : ""}
              {postTitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close comments modal"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200 hover:text-slate-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-3">
          {comments.length === 0 ? (
            <div className="py-10 text-center text-xs text-slate-400">
              No comments yet. Start the conversation below.
            </div>
          ) : (
            comments.map((comment) => (
              <CommentThread
                key={comment.id}
                comment={comment}
                onLikeComment={(id) =>
                  setComments((prev) => toggleCommentLikeTree(prev, id))
                }
                onReplyComment={(parentId, text) =>
                  setComments((prev) =>
                    addReplyTree(prev, parentId, {
                      id: `r-${Date.now()}`,
                      author: "You",
                      avatar: "https://i.pravatar.cc/100?img=68",
                      text,
                      timeAgo: "Just now",
                      likes: 0,
                      likedByMe: false,
                      replies: [],
                    }),
                  )
                }
              />
            ))
          )}
        </div>

        <form
          onSubmit={handleAddTopComment}
          className="flex items-center gap-2.5 border-t border-slate-100 bg-slate-50/70 px-5 py-3.5"
        >
          <img
            src="https://i.pravatar.cc/100?img=68"
            alt="Your avatar"
            className="h-8 w-8 shrink-0 rounded-full bg-slate-200 object-cover"
          />
          <div className="flex flex-1 items-center rounded-full border border-slate-200 bg-white px-3.5 py-2 focus-within:border-[#17464C]">
            <input
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder={placeholder}
              className="w-full bg-transparent text-xs text-slate-800 outline-none placeholder:text-slate-400"
            />
            <button
              type="submit"
              aria-label="Send comment"
              disabled={!newComment.trim()}
              className="ml-2 inline-flex items-center justify-center rounded-full bg-[#17464C] p-1.5 text-white transition-colors hover:bg-[#11353A] disabled:opacity-40"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
