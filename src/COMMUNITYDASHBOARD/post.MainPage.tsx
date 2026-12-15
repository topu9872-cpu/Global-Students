"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  FileText,
  Filter,
  GraduationCap,
  HelpCircle,
  Image as ImageIcon,
  MessageCircle,
  Plus,
  Search,
  X,
} from "lucide-react";

import {
  CommentNode,
  initialCommentsByPost,
  initialPosts,
  Post,
  PostType,
} from "./Types/post";
import PostCard from "./post.PostCard";
import { CommentModal } from "./community.CommentModal";

const FILTERS = [
  "All",
  "Questions",
  "Discussions",
  "Photos",
  "Study Updates",
  "Resources",
] as const;

export default function CommunityPostsPage() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [sort, setSort] = useState<"Newest" | "Popular">("Newest");

  const [activeCommentPostId, setActiveCommentPostId] = useState<number | null>(
    null,
  );
  const [commentsMap, setCommentsMap] = useState<
    Record<number, CommentNode[]>
  >(initialCommentsByPost);
  const [copiedPostId, setCopiedPostId] = useState<number | null>(null);

  const [showCreate, setShowCreate] = useState(false);
  const [newType, setNewType] = useState<PostType>("question");
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [newImage, setNewImage] = useState("");
  const [newTags, setNewTags] = useState("");

  const activePost = useMemo(
    () => posts.find((p) => p.id === activeCommentPostId) ?? null,
    [posts, activeCommentPostId],
  );

  useEffect(() => {
    if (!showCreate) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowCreate(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [showCreate]);

  const filteredPosts = useMemo(() => {
    const query = search.trim().toLowerCase();

    const matched = posts.filter((post) => {
      const matchesSearch =
        !query ||
        `${post.author} ${post.content} ${post.title ?? ""} ${(post.tags ?? []).join(" ")}`
          .toLowerCase()
          .includes(query);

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
      return [...matched].sort((a, b) => b.likes - a.likes);
    }

    return matched;
  }, [posts, search, filter, sort]);

  const toggleLike = (id: number) => {
    setPosts((current) =>
      current.map((post) =>
        post.id === id
          ? {
              ...post,
              liked: !post.liked,
              likes: Math.max(0, post.likes + (post.liked ? -1 : 1)),
            }
          : post,
      ),
    );
  };

  const toggleSave = (id: number) => {
    setPosts((current) =>
      current.map((post) =>
        post.id === id ? { ...post, saved: !post.saved } : post,
      ),
    );
  };

  const handleShare = async (post: Post) => {
    const shareUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}/community?post=${post.id}`
        : `https://example.com/community?post=${post.id}`;

    if (
      typeof navigator !== "undefined" &&
      typeof navigator.share === "function"
    ) {
      try {
        await navigator.share({
          title: post.title || "Community Post",
          text: post.content,
          url: shareUrl,
        });
        return;
      } catch (err) {
        if ((err as Error)?.name === "AbortError") return;
      }
    }

    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(shareUrl);
    }
    setCopiedPostId(post.id);
    setTimeout(() => {
      setCopiedPostId((prev) => (prev === post.id ? null : prev));
    }, 1500);
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContent.trim()) return;

    const needsTitle =
      newType === "question" || newType === "study" || newType === "resource";
    if (needsTitle && !newTitle.trim()) return;

    const tags = newTags
      .split(",")
      .map((t) => t.trim().replace(/^#/, ""))
      .filter(Boolean);

    const created: Post = {
      id: Date.now(),
      type: newType,
      author: "You",
      avatar: "https://i.pravatar.cc/100?img=68",
      time: "Just now",
      title: needsTitle ? newTitle.trim() : undefined,
      content: newContent.trim(),
      image:
        newType === "image"
          ? newImage.trim() ||
            "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1000"
          : undefined,
      category: newType === "resource" ? "Learning Resource" : undefined,
      tags: tags.length > 0 ? tags : undefined,
      likes: 0,
      comments: 0,
    };

    setPosts((prev) => [created, ...prev]);
    setNewTitle("");
    setNewContent("");
    setNewImage("");
    setNewTags("");
    setShowCreate(false);
  };

  return (
    <main className="mx-auto w-full max-w-7xl space-y-5 px-4 py-6 sm:px-6 pb-12">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-(--text-primary)">
            Community Posts
          </h1>
          <p className="mt-1 text-sm text-(--text-secondary)">
            Discover what students are sharing.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowCreate(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-(--accent-color) px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-opacity hover:opacity-90"
        >
          <Plus size={17} />
          Create Post
        </button>
      </header>

      <section className="flex flex-col gap-3 sm:flex-row">
        <div className="flex h-11 min-w-0 flex-1 items-center gap-2.5 rounded-xl border border-(--border-color) bg-(--card-bg) px-3.5 focus-within:border-(--accent-color)">
          <Search size={18} className="shrink-0 text-(--text-secondary)" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search community posts..."
            className="h-full min-w-0 flex-1 bg-transparent text-sm text-(--text-primary) outline-none placeholder:text-(--text-secondary)"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="rounded-md p-1 text-(--text-secondary) hover:bg-(--bg-secondary) hover:text-(--text-primary)"
            >
              <X size={15} />
            </button>
          )}
        </div>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as "Newest" | "Popular")}
          className="h-11 rounded-xl border border-(--border-color) bg-(--card-bg) px-3.5 text-sm font-medium text-(--text-primary) outline-none focus:border-(--accent-color)"
        >
          <option value="Newest">Newest</option>
          <option value="Popular">Popular</option>
        </select>
      </section>

      <nav className="flex gap-2 overflow-x-auto pb-1">
        {FILTERS.map((item) => {
          const isActive = filter === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-(--accent-color) text-white"
                  : "border border-(--border-color) bg-(--card-bg) text-(--text-secondary) hover:border-(--accent-color)/40 hover:text-(--text-primary)"
              }`}
            >
              {item}
            </button>
          );
        })}
      </nav>

      <section>
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredPosts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                isCopied={copiedPostId === post.id}
                onToggleLike={toggleLike}
                onToggleSave={toggleSave}
                onOpenComments={setActiveCommentPostId}
                onShare={handleShare}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-(--border-color) bg-(--card-bg) px-6 py-14 text-center">
            <Filter size={28} className="mx-auto text-(--text-secondary)" />
            <h2 className="mt-3 text-base font-semibold text-(--text-primary)">
              No posts found
            </h2>
            <p className="mt-1 text-sm text-(--text-secondary)">
              Try another search or category.
            </p>
            {(search || filter !== "All") && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setFilter("All");
                }}
                className="mt-4 rounded-xl bg-(--bg-secondary) px-4 py-2 text-xs font-semibold text-(--accent-color) hover:opacity-90"
              >
                Reset Filters
              </button>
            )}
          </div>
        )}
      </section>

      {showCreate && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          onClick={() => setShowCreate(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Create post"
        >
          <form
            onSubmit={handleCreatePost}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md space-y-4 rounded-2xl border border-(--border-color) bg-(--card-bg) p-5 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-(--border-color) pb-3">
              <h2 className="text-base font-bold text-(--text-primary)">
                Create Post
              </h2>
              <button
                type="button"
                onClick={() => setShowCreate(false)}
                aria-label="Close create post modal"
                className="rounded-lg p-1 text-(--text-secondary) hover:bg-(--bg-secondary) hover:text-(--text-primary)"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "question", label: "Question", icon: HelpCircle },
                  { id: "text", label: "Discussion", icon: MessageCircle },
                  { id: "image", label: "Photo", icon: ImageIcon },
                  { id: "study", label: "Study", icon: GraduationCap },
                  { id: "resource", label: "Resource", icon: FileText },
                ] as const
              ).map((item) => {
                const Icon = item.icon;
                const active = newType === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setNewType(item.id)}
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "bg-(--accent-color) text-white"
                        : "bg-(--bg-secondary) text-(--text-secondary) hover:text-(--text-primary)"
                    }`}
                  >
                    <Icon size={13} />
                    {item.label}
                  </button>
                );
              })}
            </div>

            {(newType === "question" ||
              newType === "study" ||
              newType === "resource") && (
              <input
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Post title..."
                className="h-10 w-full rounded-xl border border-(--border-color) bg-(--bg-primary) px-3 text-sm text-(--text-primary) outline-none focus:border-(--accent-color)"
              />
            )}

            <textarea
              required
              rows={3}
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              placeholder="Write something for the community..."
              className="w-full resize-none rounded-xl border border-(--border-color) bg-(--bg-primary) p-3 text-sm text-(--text-primary) outline-none focus:border-(--accent-color)"
            />

            {newType === "image" && (
              <input
                type="url"
                value={newImage}
                onChange={(e) => setNewImage(e.target.value)}
                placeholder="Image URL (optional)"
                className="h-10 w-full rounded-xl border border-(--border-color) bg-(--bg-primary) px-3 text-sm text-(--text-primary) outline-none focus:border-(--accent-color)"
              />
            )}

            <input
              type="text"
              value={newTags}
              onChange={(e) => setNewTags(e.target.value)}
              placeholder="Tags: React, Study, Notes"
              className="h-10 w-full rounded-xl border border-(--border-color) bg-(--bg-primary) px-3 text-sm text-(--text-primary) outline-none focus:border-(--accent-color)"
            />

            <div className="flex justify-end gap-2 border-t border-(--border-color) pt-3">
              <button
                type="button"
                onClick={() => setShowCreate(false)}
                className="rounded-xl border border-(--border-color) px-4 py-2 text-xs font-medium text-(--text-secondary) hover:bg-(--bg-secondary)"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-(--accent-color) px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
              >
                Publish
              </button>
            </div>
          </form>
        </div>
      )}

      <CommentModal
        isOpen={Boolean(activePost)}
        onClose={() => setActiveCommentPostId(null)}
        postTitle={
          activePost ? `${activePost.author}'s Post` : "Post Comments"
        }
        postSubtitle={activePost?.title || activePost?.content}
        comments={
          activePost ? (commentsMap[activePost.id] as unknown as never[]) ?? [] : []
        }
        setComments={(nextComments) => {
          if (!activePost) return;
          const postId = activePost.id;

          setCommentsMap((prev) => {
            const current = (prev[postId] as unknown as never[]) ?? [];
            const resolved = (
              typeof nextComments === "function"
                ? nextComments(current)
                : nextComments
            ) as unknown as CommentNode[];

            const countNodes = (nodes: CommentNode[]): number =>
              nodes.reduce(
                (sum, node) => sum + 1 + countNodes(node.replies ?? []),
                0,
              );

            setPosts((prevPosts) =>
              prevPosts.map((p) =>
                p.id === postId ? { ...p, comments: countNodes(resolved) } : p,
              ),
            );

            return {
              ...prev,
              [postId]: resolved,
            };
          });
        }}
        placeholder="Write a comment..."
      />
    </main>
  );
}