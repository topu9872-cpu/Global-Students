'use client';

import React from 'react';
import {
  ThumbsUp,
  MessageSquare,
  Share2,
  Bookmark,
  MoreHorizontal,
  ArrowBigUp,
  Globe,
  Users,
} from 'lucide-react';
import {
  DiscussionPost,
  QuestionPost,
  StudyGroupPost,
} from './Types/community';

export function DiscussionCard({
  post,
  onToggleFollow,
  onToggleLike,
  onToggleSave,
}: {
  post: DiscussionPost;
  onToggleFollow: (authorId: string) => void;
  onToggleLike: (id: string) => void;
  onToggleSave: (id: string) => void;
}) {
  return (
    <article className="bg-white border border-slate-200/90 rounded-xl p-5 shadow-xs">
      {/* Author Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <img
            src={post.author.avatar}
            alt={post.author.name}
            className="w-10 h-10 rounded-full object-cover bg-slate-200"
          />
          <div>
            <h4 className="text-sm font-semibold text-slate-900">
              {post.author.name}
            </h4>
            <p className="text-xs text-slate-500">
              {post.author.subtitle} · {post.timeAgo}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onToggleFollow(post.author.id)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              post.author.isFollowing
                ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                : 'bg-[#17464C] text-white hover:bg-[#11353A]'
            }`}
          >
            {post.author.isFollowing ? 'Following' : 'Follow'}
          </button>
          <button
            aria-label="More options"
            className="p-1 text-slate-400 hover:text-slate-600 rounded-md"
          >
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Category Pill */}
      <span className="inline-block px-2.5 py-0.5 mb-2.5 text-xs font-medium bg-[#F9EDD2] text-[#8E6A23] rounded-md">
        Discussion
      </span>

      {/* Title & Excerpt */}
      <h3 className="text-base font-bold text-slate-900 leading-snug mb-1.5">
        {post.title}
      </h3>
      <p className="text-xs text-slate-600 leading-relaxed mb-3 line-clamp-2">
        {post.excerpt}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 text-[11px] font-medium bg-[#E9EFF3] text-slate-700 rounded-md"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Metrics Row */}
      <div className="flex items-center gap-4 text-xs text-slate-500 pb-3 border-b border-slate-100">
        <span className="flex items-center gap-1">
          <ThumbsUp className="w-3.5 h-3.5" /> {post.likes}
        </span>
        <span className="flex items-center gap-1">
          <MessageSquare className="w-3.5 h-3.5" /> {post.comments}
        </span>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-between pt-3 text-xs font-medium text-slate-600">
        <button
          onClick={() => onToggleLike(post.id)}
          className={`flex items-center gap-1.5 hover:text-[#17464C] transition-colors ${
            post.isLiked ? 'text-[#17464C] font-semibold' : ''
          }`}
        >
          <ThumbsUp className="w-4 h-4" /> Like
        </button>
        <button className="flex items-center gap-1.5 hover:text-[#17464C] transition-colors">
          <MessageSquare className="w-4 h-4" /> Comment
        </button>
        <button className="flex items-center gap-1.5 hover:text-[#17464C] transition-colors">
          <Share2 className="w-4 h-4" /> Share
        </button>
        <button
          onClick={() => onToggleSave(post.id)}
          className={`flex items-center gap-1.5 hover:text-[#17464C] transition-colors ${
            post.isSaved ? 'text-[#17464C] font-semibold' : ''
          }`}
        >
          <Bookmark className="w-4 h-4" /> Save
        </button>
      </div>
    </article>
  );
}

export function QuestionCard({
  post,
  onToggleUpvote,
  onToggleSave,
}: {
  post: QuestionPost;
  onToggleUpvote: (id: string) => void;
  onToggleSave: (id: string) => void;
}) {
  return (
    <article className="bg-white border border-slate-200/90 rounded-xl p-5 shadow-xs">
      {/* Status Badges */}
      <div className="flex items-center gap-2 mb-3">
        <span className="px-2.5 py-0.5 text-xs font-medium bg-[#F9EDD2] text-[#8E6A23] rounded-md">
          Question
        </span>
        {post.isAnswered && (
          <span className="px-2.5 py-0.5 text-xs font-medium bg-[#DCF3E6] text-[#1E7546] rounded-md">
            Answered
          </span>
        )}
      </div>

      {/* Title & Excerpt */}
      <h3 className="text-base font-bold text-slate-900 leading-snug mb-1.5">
        {post.title}
      </h3>
      <p className="text-xs text-slate-600 leading-relaxed mb-3 line-clamp-2">
        {post.excerpt}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 pb-4 border-b border-slate-100">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 text-[11px] font-medium bg-[#E9EFF3] text-slate-700 rounded-md"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Action Footer */}
      <div className="flex items-center justify-between pt-3 text-xs font-medium text-slate-600">
        <button
          onClick={() => onToggleUpvote(post.id)}
          className={`flex items-center gap-1.5 hover:text-[#17464C] transition-colors ${
            post.isUpvoted ? 'text-[#17464C] font-semibold' : ''
          }`}
        >
          <ArrowBigUp className="w-4 h-4" /> Upvote ({post.upvotes})
        </button>
        <button className="flex items-center gap-1.5 hover:text-[#17464C] transition-colors">
          <MessageSquare className="w-4 h-4" /> Answer
        </button>
        <button className="flex items-center gap-1.5 hover:text-[#17464C] transition-colors">
          <Share2 className="w-4 h-4" /> Share
        </button>
        <button
          onClick={() => onToggleSave(post.id)}
          className={`flex items-center gap-1.5 hover:text-[#17464C] transition-colors ${
            post.isSaved ? 'text-[#17464C] font-semibold' : ''
          }`}
        >
          <Bookmark className="w-4 h-4" /> Save
        </button>
      </div>
    </article>
  );
}

export function StudyGroupCard({
  group,
  onToggleJoin,
  onToggleSave,
}: {
  group: StudyGroupPost;
  onToggleJoin: (id: string) => void;
  onToggleSave: (id: string) => void;
}) {
  return (
    <article className="bg-white border border-slate-200/90 rounded-xl p-5 shadow-xs">
      {/* Header */}
      <div className="flex items-center gap-2 mb-3">
        <span className="text-sm font-bold text-slate-900">
          Study Group Card
        </span>
        <span className="px-2.5 py-0.5 text-xs font-medium bg-[#F9EDD2] text-[#8E6A23] rounded-md">
          Group
        </span>
      </div>

      {/* Body */}
      <div className="flex gap-3.5 mb-4">
        <div className="w-24 h-24 shrink-0 rounded-lg bg-[#2C2C2E] flex items-center justify-center px-2 text-center">
          <span className="text-xs font-serif font-medium text-amber-50/90 tracking-wide">
            {group.coverLabel}
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-bold text-slate-900 mb-1">
            {group.title}
          </h3>
          <p className="text-xs text-slate-600 line-clamp-2 mb-2">
            {group.description}
          </p>
          <div className="space-y-1 text-[11px] text-slate-500">
            <div className="flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-slate-400" />
              <span>{group.visibility}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-slate-400" />
              <span>{group.membersCount} members</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="flex items-center justify-between pt-3 border-t border-slate-100">
        <div className="flex items-center gap-2">
          <button className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-[#17464C] text-white hover:bg-[#11353A] transition-colors">
            Explore Group
          </button>
          <button
            onClick={() => onToggleJoin(group.id)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              group.isJoined
                ? 'bg-slate-200 text-slate-800'
                : 'bg-[#285A61] text-white hover:bg-[#1F484E]'
            }`}
          >
            {group.isJoined ? 'Joined' : 'Join Group'}
          </button>
        </div>

        <div className="flex items-center gap-2.5 text-slate-500">
          <button
            aria-label="Share group"
            className="hover:text-slate-800 transition-colors"
          >
            <Share2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onToggleSave(group.id)}
            aria-label="Save group"
            className={`hover:text-slate-800 transition-colors ${
              group.isSaved ? 'text-[#17464C]' : ''
            }`}
          >
            <Bookmark className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
}