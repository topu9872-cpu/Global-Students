"use client";

import React, { useState } from "react";

import {
  Author,
  DiscussionPost,
  FeedTab,
  QuestionPost,
  StudyGroupPost,
} from "./Types/community";
import { LeftSidebar } from "./community.LeftSidebar";
import {
  DiscussionCard,
  QuestionCard,
  StudyGroupCard,
} from "./community.FeedCards";
import { RightSidebar } from "./community.RightSidebar";
import CreatePostModal from "./community.create-post";
import AskQuestionModal from "./community.ask-question";
import Link from "next/link";

const INITIAL_PEOPLE: Author[] = [
  {
    id: "u1",
    name: "Sarah Chen",
    subtitle: "Computer Science, Year 3",
    avatar: "https://i.pravatar.cc/150?u=sarah1",
    isFollowing: false,
  },
  {
    id: "u2",
    name: "Bana Luuna",
    subtitle: "Computer Science, Year 3",
    avatar: "https://i.pravatar.cc/150?u=bana",
    isFollowing: false,
  },
  {
    id: "u3",
    name: "Marcus Vance",
    subtitle: "Data Science, Year 2",
    avatar: "https://i.pravatar.cc/150?u=marcus",
    isFollowing: false,
  },
];

const INITIAL_DISCUSSIONS: DiscussionPost[] = [
  {
    id: "d1",
    type: "discussion",
    author: INITIAL_PEOPLE[0],
    timeAgo: "3h ago",
    title: "How do you stay consistent while learning programming?",
    excerpt:
      "Building small daily projects and tracking progress in public helped me avoid burnout during semester exams...",
    tags: ["Programming", "Study Tips"],
    likes: 8,
    comments: 24,
  },
  {
    id: "d2",
    type: "discussion",
    author: INITIAL_PEOPLE[0],
    timeAgo: "3h ago",
    title: "Best resources for mastering relational vs. document schemas?",
    excerpt:
      "Looking for practical exercises that bridge the gap between theoretical normalization and real-world indexing...",
    tags: ["Databases", "SQL", "NoSQL"],
    likes: 15,
    comments: 11,
  },
];

const INITIAL_QUESTION: QuestionPost = {
  id: "q1",
  type: "question",
  isAnswered: true,
  title: "What is the difference between SQL and NoSQL databases?",
  excerpt:
    "SQL databases use structured schemas and tables with ACID compliance, whereas NoSQL databases store flexible JSON-like documents or key-value pairs...",
  tags: ["Databases", "SQL", "NoSQL"],
  upvotes: 32,
};

const INITIAL_GROUP: StudyGroupPost = {
  id: "g1",
  type: "group",
  title: "Full-Stack Development Learners",
  description:
    "Weekly code reviews, Next.js & TypeScript pair programming, and system design prep.",
  visibility: "Public",
  membersCount: "1.5k",
  coverLabel: "Editorial",
};

const TABS: FeedTab[] = ["For You", "Following", "Recent", "Popular"];

export default function CommunityPage() {
  const [activeNav, setActiveNav] = useState("Feed");
  const [activeTab, setActiveTab] = useState<FeedTab>("For You");
  const [composerText, setComposerText] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [isPostOpen, setIsPostOpen] = useState(false);
  const [people, setPeople] = useState<Author[]>(INITIAL_PEOPLE);
  const [discussions, setDiscussions] =
    useState<DiscussionPost[]>(INITIAL_DISCUSSIONS);
  const [question, setQuestion] = useState<QuestionPost>(INITIAL_QUESTION);
  const [group, setGroup] = useState<StudyGroupPost>(INITIAL_GROUP);
const [isQuestionOpen, setIsQuestionOpen] = useState(false);
  const handleToggleFollow = (authorId: string) => {
    setPeople((prev) =>
      prev.map((p) =>
        p.id === authorId ? { ...p, isFollowing: !p.isFollowing } : p,
      ),
    );
    setDiscussions((prev) =>
      prev.map((d) =>
        d.author.id === authorId
          ? {
              ...d,
              author: { ...d.author, isFollowing: !d.author.isFollowing },
            }
          : d,
      ),
    );
  };

  const handleCreatePost = () => {
    const trimmed = composerText.trim();
    if (!trimmed) return;

    const newPost: DiscussionPost = {
      id: `d-${Date.now()}`,
      type: "discussion",
      author: {
        id: "me",
        name: "Alex Rivera",
        subtitle: "Computer Science, Year 3",
        avatar: "https://i.pravatar.cc/150?u=alex",
        isFollowing: false,
      },
      timeAgo: "Just now",
      title: trimmed,
      excerpt: "Shared directly from the community post composer.",
      tags: selectedTopic ? [selectedTopic] : ["General"],
      likes: 0,
      comments: 0,
    };

    setDiscussions([newPost, ...discussions]);
    setComposerText("");
  };

  const filteredDiscussions = selectedTopic
    ? discussions.filter((d) =>
        d.tags.some((t) => t.toLowerCase() === selectedTopic.toLowerCase()),
      )
    : discussions;

  return (
    <div className="min-h-screen flex bg-[#F4F8FB] text-slate-900">
      {/* Left Navigation */}
      <LeftSidebar activeNav={activeNav} onSelectNav={setActiveNav} />

      {/* Center Main Feed */}
      <main className="flex-1 min-w-0 px-6 lg:px-8 py-6 max-w-5xl mx-auto">
        {/* Page Header */}
        <header className="mb-5">
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Community
          </h1>
          <p className="text-sm text-slate-600 mt-0.5">
            Connect with students, share knowledge, ask questions and grow
            together.
          </p>
        </header>

        {/* Post Composer Card */}
        <section className="bg-white border border-slate-200/90 rounded-xl p-4 mb-5 shadow-xs">
          <div className="flex items-center justify-between gap-3 mb-3">
            <span className="text-xs font-bold text-slate-800">
              Post Composer
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPostOpen(true)}
                className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-[#17464C] text-white hover:bg-[#11353A] transition-colors"
              >
                Create Post
              </button>

             <button onClick={() => setIsQuestionOpen(true)}
                className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Ask Question
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3">
            
            <div className="relative shrink-0">
              
              <img
                src="https://i.pravatar.cc/100?img=32"
                alt="Your avatar"
                className="w-9 h-9 rounded-full object-cover bg-slate-200"
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full" />
            </div>
            <input
              onClick={() => setIsPostOpen(true)}
              placeholder="Share something with the community..."
              className="w-full bg-transparent text-sm cursor-default text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />

          <AskQuestionModal
  open={isQuestionOpen}
  onClose={() => setIsQuestionOpen(false)}
  onSubmit={(question) => {
    console.log(question);
  }}
/>
          </div>
        </section>

        {/* Feed Filter Tabs */}
        <div className="flex items-center gap-2 mb-5">
          {TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  isActive
                    ? "bg-[#17464C] text-white"
                    : "text-slate-600 hover:bg-slate-200/60"
                }`}
              >
                {tab}
              </button>
            );
          })}
          {selectedTopic && (
            <button
              onClick={() => setSelectedTopic(null)}
              className="ml-auto text-xs font-medium text-[#17464C] bg-[#E1ECF2] px-2.5 py-1 rounded-md"
            >
              Topic: {selectedTopic} ✕
            </button>
          )}
        </div>

        {/* Two-Column Masonry / Feed Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
          {/* Left Feed Column: Discussions */}
          <div className="space-y-5">
            {filteredDiscussions.map((post) => (
              <DiscussionCard
                key={post.id}
                post={post}
                onToggleFollow={handleToggleFollow}
                onToggleLike={(id) =>
                  setDiscussions((prev) =>
                    prev.map((item) =>
                      item.id === id
                        ? {
                            ...item,
                            isLiked: !item.isLiked,
                            likes: item.isLiked
                              ? item.likes - 1
                              : item.likes + 1,
                          }
                        : item,
                    ),
                  )
                }
                onToggleSave={(id) =>
                  setDiscussions((prev) =>
                    prev.map((item) =>
                      item.id === id
                        ? { ...item, isSaved: !item.isSaved }
                        : item,
                    ),
                  )
                }
              />
            ))}
          </div>

          {/* Right Feed Column: Question & Study Group */}
          <div className="space-y-5">
            <QuestionCard
              post={question}
              onToggleUpvote={() =>
                setQuestion((prev) => ({
                  ...prev,
                  isUpvoted: !prev.isUpvoted,
                  upvotes: prev.isUpvoted ? prev.upvotes - 1 : prev.upvotes + 1,
                }))
              }
              onToggleSave={() =>
                setQuestion((prev) => ({ ...prev, isSaved: !prev.isSaved }))
              }
            />

            <StudyGroupCard
              group={group}
              onToggleJoin={() =>
                setGroup((prev) => ({ ...prev, isJoined: !prev.isJoined }))
              }
              onToggleSave={() =>
                setGroup((prev) => ({ ...prev, isSaved: !prev.isSaved }))
              }
            />
          </div>
        </div>
        <CreatePostModal
          open={isPostOpen}
          onClose={() => setIsPostOpen(false)}
          onPost={(post) => {}}
        />
      </main>

      {/* Right Discovery Sidebar */}
      <RightSidebar
        people={people}
        onToggleFollow={handleToggleFollow}
        selectedTopic={selectedTopic}
        onSelectTopic={setSelectedTopic}
      />
    </div>
  );
}
