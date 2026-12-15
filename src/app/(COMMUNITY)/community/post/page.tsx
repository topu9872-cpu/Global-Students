"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  Search,
  Image as ImageIcon,
  FileText,
  HelpCircle,
  GraduationCap,
  MoreHorizontal,
  Plus,
  Filter,
  ArrowUpRight,
  ThumbsUp,
  Send,
  CornerDownRight,
  X,
  Check,
} from "lucide-react";
import Image from "next/image";

type PostType = "question" | "text" | "image" | "study" | "resource";

type CommentNode = {
  id: string;
  author: string;
  avatar: string;
  text: string;
  timeAgo: string;
  likes: number;
  likedByMe: boolean;
  replies: CommentNode[];
};

type Post = {
  id: number;
  type: PostType;
  author: string;
  avatar: string;
  time: string;
  content: string;
  likes: number;
  comments: number;
  liked?: boolean;
  saved?: boolean;
  image?: string;
  title?: string;
  tags?: string[];
  category?: string;
};

const initialPosts: Post[] = [
  {
    id: 1,
    type: "question",
    author: "Sarah Ahmed",
    avatar: "https://i.pravatar.cc/100?img=47",
    time: "12 min ago",
    title: "What's the best way to improve problem-solving skills in JavaScript?",
    content:
      "I've been learning JavaScript for a while, but I still struggle with breaking down complex problems. What approach works best for you?",
    likes: 24,
    comments: 2,
    category: "Programming",
    tags: ["JavaScript", "Learning", "Problem Solving"],
  },
  {
    id: 2,
    type: "text",
    author: "Mehedi Hasan",
    avatar: "https://i.pravatar.cc/100?img=12",
    time: "35 min ago",
    content:
      "Consistency matters more than studying for 10 hours one day and doing nothing for the next three days. Small progress every day adds up.",
    likes: 56,
    comments: 1,
    tags: ["Study Motivation", "Productivity"],
  },
  {
    id: 3,
    type: "image",
    author: "Nusrat Jahan",
    avatar: "https://i.pravatar.cc/100?img=5",
    time: "1 hour ago",
    content:
      "Finally completed my study setup! A clean environment really helps me focus.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1000",
    likes: 89,
    comments: 1,
  },
  {
    id: 4,
    type: "study",
    author: "Alex Morgan",
    avatar: "https://i.pravatar.cc/100?img=33",
    time: "2 hours ago",
    title: "Completed 30 days of consistent learning!",
    content:
      "Finished my React fundamentals and built three small projects. Next goal: mastering Next.js.",
    likes: 42,
    comments: 1,
    tags: ["React", "30 Day Challenge"],
  },
  {
    id: 5,
    type: "resource",
    author: "David Kim",
    avatar: "https://i.pravatar.cc/100?img=68",
    time: "3 hours ago",
    title: "Complete JavaScript Learning Notes",
    content:
      "Sharing my organized JavaScript notes covering fundamentals, functions, arrays, objects and asynchronous programming.",
    likes: 73,
    comments: 1,
    category: "Learning Resource",
  },
];

const initialCommentsByPost: Record<number, CommentNode[]> = {
  1: [
    {
      id: "c-101",
      author: "Tanvir Rahman",
      avatar: "https://i.pravatar.cc/100?img=15",
      text: "Write out the input, expected output, and edge cases in plain comments before writing any code.",
      timeAgo: "9m",
      likes: 5,
      likedByMe: false,
      replies: [
        {
          id: "c-101-r1",
          author: "Sarah Ahmed",
          avatar: "https://i.pravatar.cc/100?img=47",
          text: "That makes splitting functions way less overwhelming.",
          timeAgo: "4m",
          likes: 2,
          likedByMe: false,
          replies: [],
        },
      ],
    },
  ],
};

const typeInfo = {
  question: { label: "Question", icon: HelpCircle },
  text: { label: "Discussion", icon: MessageCircle },
  image: { label: "Photo", icon: ImageIcon },
  study: { label: "Study Update", icon: GraduationCap },
  resource: { label: "Resource", icon: FileText },
};

function toggleCommentLike(
  items: CommentNode[],
  commentId: string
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

function appendCommentReply(
  items: CommentNode[],
  parentId: string,
  reply: CommentNode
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
        depth > 0 ? "ml-7 mt-2 border-l-2 border-(--border-color) pl-3" : "mt-3"
      }
    >
      <div className="flex items-start gap-2">
        <Image
          src={comment.avatar}
          alt={comment.author}
          width={28}
          height={28}
          className="mt-0.5 size-7 shrink-0 rounded-full object-cover"
        />
        <div className="min-w-0 flex-1">
          <div className="rounded-2xl bg-(--bg-secondary) px-3 py-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-(--text-primary)">
                {comment.author}
              </span>
              <span className="text-[11px] text-(--text-secondary)">
                {comment.timeAgo}
              </span>
            </div>
            <p className="mt-0.5 wrap-break-word text-xs leading-relaxed text-(--text-primary)">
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
                className="flex-1 rounded-full border border-(--border-color) bg-(--card-bg) px-3 py-1 text-xs text-(--text-primary) outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-(--accent-color) px-2.5 py-1 text-[11px] font-medium text-white"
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

export default function CommunityPostsPage() {
  const [posts, setPosts] = useState(initialPosts);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("Newest");

  const [activeCommentPostId, setActiveCommentPostId] = useState<number | null>(
    null
  );
  const [commentsMap, setCommentsMap] = useState<
    Record<number, CommentNode[]>
  >(initialCommentsByPost);
  const [newCommentText, setNewCommentText] = useState("");
  const [copiedPostId, setCopiedPostId] = useState<number | null>(null);

  const filters = [
    "All",
    "Questions",
    "Discussions",
    "Photos",
    "Study Updates",
    "Resources",
  ];

  const activePost = useMemo(
    () => posts.find((p) => p.id === activeCommentPostId) ?? null,
    [posts, activeCommentPostId]
  );

  useEffect(() => {
    if (!activePost) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCommentPostId(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activePost]);

  const filteredPosts = useMemo(() => {
    let result = posts.filter((post) => {
      const matchesSearch = `${post.author} ${post.content} ${post.title ?? ""}`
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" ||
        (filter === "Questions" && post.type === "question") ||
        (filter === "Discussions" && post.type === "text") ||
        (filter === "Photos" && post.type === "image") ||
        (filter === "Study Updates" && post.type === "study") ||
        (filter === "Resources" && post.type === "resource");

      return matchesSearch && matchesFilter;
    });

    if (sort === "Popular") {
      result = [...result].sort((a, b) => b.likes - a.likes);
    }

    return result;
  }, [posts, search, filter, sort]);

  const toggleLike = (id: number) => {
    setPosts((current) =>
      current.map((post) =>
        post.id === id
          ? {
              ...post,
              liked: !post.liked,
              likes: post.likes + (post.liked ? -1 : 1),
            }
          : post
      )
    );
  };

  const toggleSave = (id: number) => {
    setPosts((current) =>
      current.map((post) =>
        post.id === id ? { ...post, saved: !post.saved } : post
      )
    );
  };

  const handleShare = async (post: Post) => {
    const shareUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}/community?post=${post.id}`
        : `https://example.com/community?post=${post.id}`;
    const text = post.title || post.content;

    if (
      typeof navigator !== "undefined" &&
      typeof navigator.share === "function"
    ) {
      try {
        await navigator.share({
          title: post.title || "Community Post",
          text,
          url: shareUrl,
        });
        return;
      } catch (err) {
        if ((err as Error)?.name === "AbortError") return;
      }
    }

    if (
      typeof navigator !== "undefined" &&
      navigator.clipboard?.writeText
    ) {
      await navigator.clipboard.writeText(shareUrl);
    }
    setCopiedPostId(post.id);
    setTimeout(() => {
      setCopiedPostId((prev) => (prev === post.id ? null : prev));
    }, 1500);
  };

  const handleAddTopComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCommentPostId) return;
    const trimmed = newCommentText.trim();
    if (!trimmed) return;

    const created: CommentNode = {
      id: `c-${Date.now()}`,
      author: "You",
      avatar: "https://i.pravatar.cc/100?img=68",
      text: trimmed,
      timeAgo: "Just now",
      likes: 0,
      likedByMe: false,
      replies: [],
    };

    setCommentsMap((prev) => ({
      ...prev,
      [activeCommentPostId]: [...(prev[activeCommentPostId] ?? []), created],
    }));

    setPosts((prev) =>
      prev.map((p) =>
        p.id === activeCommentPostId ? { ...p, comments: p.comments + 1 } : p
      )
    );

    setNewCommentText("");
  };

  const renderPost = (post: Post) => {
    const TypeIcon = typeInfo[post.type].icon;
    const isCopied = copiedPostId === post.id;

    return (
      <article
        key={post.id}
        className="flex flex-col justify-between overflow-hidden rounded-2xl border border-(--border-color) bg-(--card-bg)"
      >
        <div>
          <div className="flex items-start justify-between gap-2 p-4 pb-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <Image
                src={post.avatar}
                alt={post.author}
                width={36}
                height={36}
                className="size-9 shrink-0 rounded-full object-cover"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-(--text-primary)">
                  {post.author}
                </p>
                <p className="truncate text-xs text-(--text-secondary)">
                  {post.time}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <span className="flex items-center gap-1 rounded-full bg-(--bg-secondary) px-2 py-0.5 text-[11px] text-(--text-secondary)">
                <TypeIcon size={12} />
                {typeInfo[post.type].label}
              </span>
              <button
                type="button"
                aria-label="More options"
                className="rounded-full p-1 text-(--text-secondary) hover:bg-(--bg-secondary)"
              >
                <MoreHorizontal size={17} />
              </button>
            </div>
          </div>

          <div className="px-4 pb-3">
            {post.type === "question" && (
              <div>
                <h2 className="line-clamp-2 text-sm font-bold leading-snug text-(--text-primary)">
                  {post.title}
                </h2>
                <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-(--text-secondary)">
                  {post.content}
                </p>
                {post.tags && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-medium text-(--accent-color)"
                      >
                        #{tag.replaceAll(" ", "")}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}

            {post.type === "text" && (
              <>
                <p className="line-clamp-4 whitespace-pre-line text-xs leading-relaxed text-(--text-primary)">
                  {post.content}
                </p>
                {post.tags && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-medium text-(--accent-color)"
                      >
                        #{tag.replaceAll(" ", "")}
                      </span>
                    ))}
                  </div>
                )}
              </>
            )}

            {post.type === "image" && (
              <>
                <p className="mb-2.5 line-clamp-2 text-xs leading-relaxed text-(--text-primary)">
                  {post.content}
                </p>
                <img
                  src={post.image}
                  alt="Community post"
                  className="h-40 w-full rounded-xl object-cover"
                />
              </>
            )}

            {post.type === "study" && (
              <div className="rounded-xl border border-(--border-color) bg-(--bg-secondary) p-3">
                <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-(--accent-color)">
                  <GraduationCap size={15} />
                  Learning Milestone
                </div>
                <h2 className="line-clamp-2 text-sm font-bold text-(--text-primary)">
                  {post.title}
                </h2>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-(--text-secondary)">
                  {post.content}
                </p>
                {post.tags && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-(--card-bg) px-2 py-0.5 text-[11px] text-(--text-secondary)"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}

            {post.type === "resource" && (
              <div className="flex items-start gap-2.5 rounded-xl border border-(--border-color) bg-(--bg-secondary) p-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-(--card-bg) text-(--accent-color)">
                  <FileText size={20} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-1">
                    <h2 className="line-clamp-1 text-xs font-bold text-(--text-primary)">
                      {post.title}
                    </h2>
                    <ArrowUpRight
                      size={15}
                      className="shrink-0 text-(--text-secondary)"
                    />
                  </div>
                  <p className="mt-0.5 text-[11px] text-(--text-secondary)">
                    {post.category}
                  </p>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-(--text-secondary)">
                    {post.content}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div>
          <div className="mx-4 border-t border-(--border-color)" />
          <div className="flex items-center justify-between gap-2 px-4 py-2.5">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => toggleLike(post.id)}
                className={`flex items-center gap-1 text-xs transition-colors ${
                  post.liked
                    ? "font-semibold text-red-500"
                    : "text-(--text-secondary) hover:text-red-500"
                }`}
              >
                <Heart
                  size={16}
                  fill={post.liked ? "currentColor" : "none"}
                />
                <span>{post.likes}</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveCommentPostId(post.id)}
                className="flex items-center gap-1 text-xs text-(--text-secondary) hover:text-(--accent-color)"
              >
                <MessageCircle size={16} />
                <span>{post.comments}</span>
              </button>

              <button
                type="button"
                onClick={() => handleShare(post)}
                className="flex items-center gap-1 text-xs text-(--text-secondary) hover:text-(--accent-color)"
                aria-label="Share post"
              >
                {isCopied ? (
                  <>
                    <Check size={16} className="text-emerald-600" />
                    <span className="text-[11px] font-medium text-emerald-600">
                      Copied
                    </span>
                  </>
                ) : (
                  <Share2 size={16} />
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={() => toggleSave(post.id)}
              aria-label="Bookmark post"
              className={`rounded-lg p-1 ${
                post.saved
                  ? "text-(--accent-color)"
                  : "text-(--text-secondary) hover:text-(--accent-color)"
              }`}
            >
              <Bookmark
                size={17}
                fill={post.saved ? "currentColor" : "none"}
              />
            </button>
          </div>
        </div>
      </article>
    );
  };

  const activeComments = activePost
    ? commentsMap[activePost.id] ?? []
    : [];

  return (
    <main className="mx-auto w-full max-w-7xl space-y-5 px-4 pb-10">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-(--text-primary)">
            Community Posts
          </h1>
          <p className="mt-1 text-sm text-(--text-secondary)">
            Discover what students are sharing.
          </p>
        </div>

        <button
          type="button"
          className="flex items-center gap-2 rounded-xl bg-(--accent-color) px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          <Plus size={17} />
          Create Post
        </button>
      </header>

      <section className="flex flex-col gap-3 sm:flex-row">
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-(--border-color) bg-(--card-bg) px-3">
          <Search size={18} className="shrink-0 text-(--text-secondary)" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search community posts..."
            className="h-11 min-w-0 flex-1 bg-transparent text-sm text-(--text-primary) outline-none placeholder:text-(--text-secondary)"
          />
        </div>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="h-11 rounded-xl border border-(--border-color) bg-(--card-bg) px-3 text-sm text-(--text-primary) outline-none"
        >
          <option>Newest</option>
          <option>Popular</option>
        </select>
      </section>

      <nav className="flex gap-2 overflow-x-auto pb-1">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              filter === item
                ? "bg-(--accent-color) text-white"
                : "border border-(--border-color) bg-(--card-bg) text-(--text-secondary) hover:text-(--text-primary)"
            }`}
          >
            {item}
          </button>
        ))}
      </nav>

      {/* 3 cards on large screens, 4 cards on extra-large screens */}
      <section>
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredPosts.map(renderPost)}
          </div>
        ) : (
          <div className="rounded-2xl border border-(--border-color) bg-(--card-bg) px-5 py-12 text-center">
            <Filter size={28} className="mx-auto text-(--text-secondary)" />
            <h3 className="mt-3 font-semibold text-(--text-primary)">
              No posts found
            </h3>
            <p className="mt-1 text-sm text-(--text-secondary)">
              Try another search or category.
            </p>
          </div>
        )}
      </section>

      {/* Facebook-Style Comment Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
          onClick={() => setActiveCommentPostId(null)}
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
                  {activePost.author}&apos;s Post
                </h3>
                <p className="mt-0.5 line-clamp-1 text-xs text-(--text-secondary)">
                  {activePost.title || activePost.content}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveCommentPostId(null)}
                aria-label="Close comments"
                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-(--bg-secondary) text-(--text-secondary) transition-colors hover:text-(--text-primary)"
              >
                <X size={16} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-3">
              {activeComments.length === 0 ? (
                <p className="py-10 text-center text-xs text-(--text-secondary)">
                  No comments yet. Be the first to comment.
                </p>
              ) : (
                activeComments.map((c) => (
                  <CommentRow
                    key={c.id}
                    comment={c}
                    onLike={(commentId) =>
                      setCommentsMap((prev) => ({
                        ...prev,
                        [activePost.id]: toggleCommentLike(
                          prev[activePost.id] ?? [],
                          commentId
                        ),
                      }))
                    }
                    onReply={(parentId, text) => {
                      const reply: CommentNode = {
                        id: `r-${Date.now()}`,
                        author: "You",
                        avatar: "https://i.pravatar.cc/100?img=68",
                        text,
                        timeAgo: "Just now",
                        likes: 0,
                        likedByMe: false,
                        replies: [],
                      };
                      setCommentsMap((prev) => ({
                        ...prev,
                        [activePost.id]: appendCommentReply(
                          prev[activePost.id] ?? [],
                          parentId,
                          reply
                        ),
                      }));
                      setPosts((prev) =>
                        prev.map((p) =>
                          p.id === activePost.id
                            ? { ...p, comments: p.comments + 1 }
                            : p
                        )
                      );
                    }}
                  />
                ))
              )}
            </div>

            <form
              onSubmit={handleAddTopComment}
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
                  placeholder="Write a comment..."
                  className="w-full bg-transparent text-xs text-(--text-primary) outline-none placeholder:text-(--text-secondary)"
                />
                <button
                  type="submit"
                  aria-label="Send comment"
                  disabled={!newCommentText.trim()}
                  className="ml-2 inline-flex items-center justify-center rounded-full bg-(--accent-color) p-1.5 text-white disabled:opacity-40"
                >
                  <Send size={14} />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}