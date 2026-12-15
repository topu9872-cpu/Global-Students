"use client";

import React, { useEffect, useState } from "react";
import {
  ThumbsUp,
  MessageSquare,
  Share2,
  Bookmark,
  MoreHorizontal,
  ArrowBigUp,
  Globe,
  Users,
  Check,
  Copy,
  ExternalLink,
} from "lucide-react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import {
  DiscussionPost,
  QuestionPost,
  StudyGroupPost,
} from "./Types/community";
import { CommentItem, CommentModal } from "./community.CommentModal";

function countAllComments(items: CommentItem[]): number {
  return items.reduce(
    (sum, item) => sum + 1 + countAllComments(item.replies),
    0
  );
}

function SharePopover({
  shareUrl,
  shareTitle,
  onClose,
  onSelectChannel,
}: {
  shareUrl: string;
  shareTitle: string;
  onClose: () => void;
  onSelectChannel?: (channel: string) => void;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      }
    } finally {
      setCopied(true);
      onSelectChannel?.("copy_link");
      setTimeout(() => {
        setCopied(false);
        onClose();
      }, 1300);
    }
  };

  const targets = [
    {
      name: "WhatsApp",
      href: `https://wa.me/?text=${encodeURIComponent(`${shareTitle}${shareUrl}`)}`,
      channel: "whatsapp",
    },
    {
      name: "X (Twitter)",
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(shareUrl)}`,
      channel: "x",
    },
    {
      name: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
      channel: "linkedin",
    },
  ];

  return (
    <div className="absolute right-0 bottom-11 z-20 w-52 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg">
      <button
        type="button"
        onClick={handleCopyLink}
        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-100"
      >
        {copied ? (
          <Check className="h-4 w-4 text-emerald-600" />
        ) : (
          <Copy className="h-4 w-4 text-slate-500" />
        )}
        <span>{copied ? "Link copied!" : "Copy link"}</span>
      </button>

      <div className="my-1 border-t border-slate-100" />

      {targets.map((target) => (
        <a
          key={target.name}
          href={target.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            onSelectChannel?.(target.channel);
            onClose();
          }}
          className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100"
        >
          <span>{target.name}</span>
          <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
        </a>
      ))}
    </div>
  );
}

export function DiscussionCard({
  post,
  onToggleFollow,
  onToggleLike,
  onToggleSave,
  onSharePost,
}: {
  post: DiscussionPost;
  onToggleFollow: (authorId: string) => void;
  onToggleLike: (id: string) => void;
  onToggleSave: (id: string) => void;
  onSharePost?: (id: string, channel: string) => void;
}) {
  const [isLiked, setIsLiked] = useState(Boolean(post.isLiked));
  const [likesCount, setLikesCount] = useState<number>(post.likes ?? 128);
  const [saved, setSaved] = useState<boolean>(Boolean(post.isSaved));
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  const [comments, setComments] = useState<CommentItem[]>([
    {
      id: "c-1",
      author: "Sarah Jenkins",
      avatar: "https://i.pravatar.cc/100?img=32",
      text: "Shipping a full project end-to-end teaches more than 10 tutorials.",
      timeAgo: "1h",
      likes: 6,
      likedByMe: false,
      replies: [
        {
          id: "c-1-r-1",
          author: post.author.name,
          avatar: post.author.avatar,
          text: "100% agree—wiring env vars and production bugs was huge.",
          timeAgo: "42m",
          likes: 2,
          likedByMe: false,
          replies: [],
        },
      ],
    },
  ]);

  useEffect(() => {
    setSaved(Boolean(post.isSaved));
  }, [post.isSaved]);

  const totalComments =
    typeof post.comments === "number"
      ? Math.max(post.comments, countAllComments(comments))
      : countAllComments(comments);

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/discussions/${post.id}`
      : `https://example.com/discussions/${post.id}`;

  const handleShareClick = async () => {
    if (
      typeof navigator !== "undefined" &&
      typeof navigator.share === "function"
    ) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt,
          url: shareUrl,
        });
        onSharePost?.(post.id, "native");
        return;
      } catch (err) {
        if ((err as Error)?.name === "AbortError") return;
      }
    }
    setShareOpen((prev) => !prev);
  };

  return (
    <>
      <article className="relative flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-4 shadow-xs">
        <div>
          <div className="mb-3 flex items-start justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2.5">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="h-9 w-9 shrink-0 rounded-full bg-slate-200 object-cover"
              />
              <div className="min-w-0">
                <h4 className="truncate text-sm font-semibold text-slate-900">
                  {post.author.name}
                </h4>
                <p className="truncate text-[11px] text-slate-500">
                  {post.author.subtitle} · {post.timeAgo}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={() => onToggleFollow(post.author.id)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                  post.author.isFollowing
                    ? "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    : "bg-[#17464C] text-white hover:bg-[#11353A]"
                }`}
              >
                {post.author.isFollowing ? "Following" : "Follow"}
              </button>
              <button
                type="button"
                aria-label="More options"
                className="rounded-md p-1 text-slate-400 hover:text-slate-600"
              >
                <MoreHorizontal className="h-4 w-4" />
              </button>
            </div>
          </div>

          <span className="mb-2 inline-block rounded-md bg-[#F9EDD2] px-2.5 py-0.5 text-xs font-medium text-[#8E6A23]">
            Discussion
          </span>

          <h3 className="mb-1.5 line-clamp-2 text-sm font-bold leading-snug text-slate-900">
            {post.title}
          </h3>
          <p className="mb-3 line-clamp-2 text-xs leading-relaxed text-slate-600">
            {post.excerpt}
          </p>

          <div className="mb-4 flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-[#E9EFF3] px-2 py-0.5 text-[11px] font-medium text-slate-700"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between border-b border-slate-100 pb-2 text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <ThumbsUp className="h-3.5 w-3.5" /> {likesCount}
            </span>
            <button
              type="button"
              onClick={() => setCommentsOpen(true)}
              className="flex items-center gap-1 hover:underline"
            >
              <MessageSquare className="h-3.5 w-3.5" /> {totalComments}
            </button>
          </div>

          <div className="relative flex items-center justify-between pt-2.5 text-xs font-medium text-slate-600">
            <button
              type="button"
              onClick={() => {
                setIsLiked((v) => !v);
                setLikesCount((n) => (isLiked ? n - 1 : n + 1));
                onToggleLike(post.id);
              }}
              className={`flex items-center gap-1 rounded-lg px-1.5 py-1 hover:bg-slate-50 ${
                isLiked ? "font-semibold text-red-500" : ""
              }`}
            >
              {isLiked ? (
                <FaHeart className="size-3.5" color="#EF4444" />
              ) : (
                <FaRegHeart className="size-3.5" />
              )}
              <span>Like</span>
            </button>

            <button
              type="button"
              onClick={() => setCommentsOpen(true)}
              className="flex items-center gap-1 rounded-lg px-1.5 py-1 hover:bg-slate-50 hover:text-[#17464C]"
            >
              <MessageSquare className="h-3.5 w-3.5" /> Comment
            </button>

            <button
              type="button"
              onClick={handleShareClick}
              className="flex items-center gap-1 rounded-lg px-1.5 py-1 hover:bg-slate-50 hover:text-[#17464C]"
            >
              <Share2 className="h-3.5 w-3.5" /> Share
            </button>

            <button
              type="button"
              onClick={() => {
                setSaved((prev) => !prev);
                onToggleSave(post.id);
              }}
              className={`flex items-center gap-1 rounded-lg px-1.5 py-1 hover:bg-slate-50 hover:text-[#17464C] ${
                saved ? "font-semibold text-[#17464C]" : ""
              }`}
            >
              <Bookmark
                className="h-3.5 w-3.5"
                fill={saved ? "currentColor" : "none"}
              />
              {saved ? "Saved" : "Save"}
            </button>

            {shareOpen && (
              <SharePopover
                shareUrl={shareUrl}
                shareTitle={post.title}
                onClose={() => setShareOpen(false)}
                onSelectChannel={(ch) => onSharePost?.(post.id, ch)}
              />
            )}
          </div>
        </div>
      </article>

      <CommentModal
        isOpen={commentsOpen}
        onClose={() => setCommentsOpen(false)}
        postTitle={post.title}
        postSubtitle={post.author.name}
        comments={comments}
        setComments={setComments}
      />
    </>
  );
}

export function QuestionCard({
  post,
  onToggleUpvote,
  onToggleSave,
  onSharePost,
}: {
  post: QuestionPost;
  onToggleUpvote: (id: string) => void;
  onToggleSave: (id: string) => void;
  onSharePost?: (id: string, channel: string) => void;
}) {
  const [saved, setSaved] = useState<boolean>(Boolean(post.isSaved));
  const [answerOpen, setAnswerOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [answers, setAnswers] = useState<CommentItem[]>([]);

  useEffect(() => {
    setSaved(Boolean(post.isSaved));
  }, [post.isSaved]);

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/questions/${post.id}`
      : `https://example.com/questions/${post.id}`;

  const handleShareClick = async () => {
    if (
      typeof navigator !== "undefined" &&
      typeof navigator.share === "function"
    ) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt,
          url: shareUrl,
        });
        onSharePost?.(post.id, "native");
        return;
      } catch (err) {
        if ((err as Error)?.name === "AbortError") return;
      }
    }
    setShareOpen((prev) => !prev);
  };

  return (
    <>
      <article className="relative flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-4 shadow-xs">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <span className="rounded-md bg-[#F9EDD2] px-2.5 py-0.5 text-xs font-medium text-[#8E6A23]">
              Question
            </span>
            {post.isAnswered && (
              <span className="rounded-md bg-[#DCF3E6] px-2.5 py-0.5 text-xs font-medium text-[#1E7546]">
                Answered
              </span>
            )}
          </div>

          <h3 className="mb-1.5 line-clamp-2 text-sm font-bold leading-snug text-slate-900">
            {post.title}
          </h3>
          <p className="mb-3 line-clamp-2 text-xs leading-relaxed text-slate-600">
            {post.excerpt}
          </p>

          <div className="flex flex-wrap gap-1.5 border-b border-slate-100 pb-4">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-[#E9EFF3] px-2 py-0.5 text-[11px] font-medium text-slate-700"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="relative flex items-center justify-between pt-2.5 text-xs font-medium text-slate-600">
          <button
            type="button"
            onClick={() => onToggleUpvote(post.id)}
            className={`flex items-center gap-1 rounded-lg px-1.5 py-1 hover:bg-slate-50 hover:text-[#17464C] ${
              post.isUpvoted ? "font-semibold text-[#17464C]" : ""
            }`}
          >
            <ArrowBigUp
              className="h-4 w-4"
              fill={post.isUpvoted ? "currentColor" : "none"}
            />
            ({post.upvotes})
          </button>

          <button
            type="button"
            onClick={() => setAnswerOpen(true)}
            className="flex items-center gap-1 rounded-lg px-1.5 py-1 hover:bg-slate-50 hover:text-[#17464C]"
          >
            <MessageSquare className="h-3.5 w-3.5" /> Answer
          </button>

          <button
            type="button"
            onClick={handleShareClick}
            className="flex items-center gap-1 rounded-lg px-1.5 py-1 hover:bg-slate-50 hover:text-[#17464C]"
          >
            <Share2 className="h-3.5 w-3.5" /> Share
          </button>

          <button
            type="button"
            onClick={() => {
              setSaved((prev) => !prev);
              onToggleSave(post.id);
            }}
            className={`flex items-center gap-1 rounded-lg px-1.5 py-1 hover:bg-slate-50 hover:text-[#17464C] ${
              saved ? "font-semibold text-[#17464C]" : ""
            }`}
          >
            <Bookmark
              className="h-3.5 w-3.5"
              fill={saved ? "currentColor" : "none"}
            />
            {saved ? "Saved" : "Save"}
          </button>

          {shareOpen && (
            <SharePopover
              shareUrl={shareUrl}
              shareTitle={post.title}
              onClose={() => setShareOpen(false)}
              onSelectChannel={(ch) => onSharePost?.(post.id, ch)}
            />
          )}
        </div>
      </article>

      <CommentModal
        isOpen={answerOpen}
        onClose={() => setAnswerOpen(false)}
        postTitle={post.title}
        postSubtitle="Community Answers"
        comments={answers}
        setComments={setAnswers}
        placeholder="Write an answer..."
      />
    </>
  );
}

export function StudyGroupCard({
  group,
  onToggleJoin,
  onToggleSave,
  onSharePost,
}: {
  group: StudyGroupPost;
  onToggleJoin: (id: string) => void;
  onToggleSave: (id: string) => void;
  onSharePost?: (id: string, channel: string) => void;
}) {
  const [saved, setSaved] = useState<boolean>(Boolean(group.isSaved));
  const [shareOpen, setShareOpen] = useState(false);

  useEffect(() => {
    setSaved(Boolean(group.isSaved));
  }, [group.isSaved]);

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/groups/${group.id}`
      : `https://example.com/groups/${group.id}`;

  const handleShareClick = async () => {
    if (
      typeof navigator !== "undefined" &&
      typeof navigator.share === "function"
    ) {
      try {
        await navigator.share({
          title: group.title,
          text: group.description,
          url: shareUrl,
        });
        onSharePost?.(group.id, "native");
        return;
      } catch (err) {
        if ((err as Error)?.name === "AbortError") return;
      }
    }
    setShareOpen((prev) => !prev);
  };

  return (
    <article className="relative flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-4 shadow-xs">
      <div>
        <div className="mb-3 flex items-center gap-2">
          <span className="text-sm font-bold text-slate-900">Study Group</span>
          <span className="rounded-md bg-[#F9EDD2] px-2.5 py-0.5 text-xs font-medium text-[#8E6A23]">
            Group
          </span>
        </div>

        <div className="mb-4 flex gap-3">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg bg-[#2C2C2E] px-2 text-center">
            <span className="font-serif text-xs font-medium tracking-wide text-amber-50/90">
              {group.coverLabel}
            </span>
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="mb-1 truncate text-sm font-bold text-slate-900">
              {group.title}
            </h3>
            <p className="mb-2 line-clamp-2 text-xs text-slate-600">
              {group.description}
            </p>
            <div className="space-y-0.5 text-[11px] text-slate-500">
              <div className="flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5 text-slate-400" />
                <span>{group.visibility}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5 text-slate-400" />
                <span>{group.membersCount} members</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative flex items-center justify-between border-t border-slate-100 pt-2.5">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            className="rounded-lg bg-[#17464C] px-2.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#11353A]"
          >
            Explore
          </button>
          <button
            type="button"
            onClick={() => onToggleJoin(group.id)}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
              group.isJoined
                ? "bg-slate-200 text-slate-800"
                : "bg-[#285A61] text-white hover:bg-[#1F484E]"
            }`}
          >
            {group.isJoined ? "Joined" : "Join"}
          </button>
        </div>

        <div className="flex items-center gap-2 text-slate-500">
          <button
            type="button"
            onClick={handleShareClick}
            aria-label="Share group"
            className="hover:text-slate-800"
          >
            <Share2 className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              setSaved((prev) => !prev);
              onToggleSave(group.id);
            }}
            aria-label="Save group"
            className={`hover:text-slate-800 ${
              saved ? "text-[#17464C]" : ""
            }`}
          >
            <Bookmark
              className="h-4 w-4"
              fill={saved ? "currentColor" : "none"}
            />
          </button>
        </div>

        {shareOpen && (
          <SharePopover
            shareUrl={shareUrl}
            shareTitle={group.title}
            onClose={() => setShareOpen(false)}
            onSelectChannel={(ch) => onSharePost?.(group.id, ch)}
          />
        )}
      </div>
    </article>
  );
}