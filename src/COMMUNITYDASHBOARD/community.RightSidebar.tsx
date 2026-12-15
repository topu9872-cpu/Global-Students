'use client';

import React from 'react';
import { Author } from './Types/community';
import Link from 'next/link';

interface RightSidebarProps {
  people: Author[];
  onToggleFollow: (id: string) => void;
  selectedTopic: string | null;
  onSelectTopic: (topic: string | null) => void;
}

const POPULAR_TOPICS = [
  'Programming',
  'Mathematics',
  'Scholarships',
  'Education',
  'IELTS',
];

export function RightSidebar({
  people,
  onToggleFollow,
  selectedTopic,
  onSelectTopic,
}: RightSidebarProps) {
  return (
    <aside className="w-76 shrink-0 border-l border-slate-200/80 bg-[#F4F8FB] px-5 py-6 space-y-6 hidden xl:block">
      {/* People to Follow */}
      <section>
        <h3 className="text-sm font-bold text-slate-900 mb-3.5">
          People to Follow
        </h3>
        <div className="space-y-3.5">
          {people.map((person) => (
            <div
              key={person.id}
              className="flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={person.avatar}
                  alt={person.name}
                  className="w-9 h-9 rounded-full object-cover shrink-0 bg-slate-200"
                />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-900 truncate">
                    {person.name}
                  </p>
                  <p className="text-[11px] text-slate-500 truncate">
                    {person.subtitle}
                  </p>
                </div>
              </div>

              <button
                onClick={() => onToggleFollow(person.id)}
                className={`px-3 py-1 rounded-lg text-xs font-medium shrink-0 transition-colors ${
                  person.isFollowing
                    ? 'bg-slate-200 text-slate-700'
                    : 'bg-[#17464C] text-white hover:bg-[#11353A]'
                }`}
              >
                {person.isFollowing ? 'Following' : 'Follow'}
              </button>
            </div>
          ))}
        </div>
        <Link href={'/community/people'} className="mt-3 text-xs font-semibold text-[#17464C] hover:underline">
          See All
        </Link>
      </section>

      <hr className="border-slate-200/80" />

      {/* Popular Topics */}
      <section>
        <h3 className="text-sm font-bold text-slate-900 mb-3">
          Popular Topics
        </h3>
        <div className="flex flex-wrap gap-2">
          {POPULAR_TOPICS.map((topic) => {
            const isSelected = selectedTopic === topic;
            return (
              <button
                key={topic}
                onClick={() => onSelectTopic(isSelected ? null : topic)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                  isSelected
                    ? 'bg-[#17464C] text-white'
                    : 'bg-[#E5EDF2] text-slate-700 hover:bg-[#D7E3EB]'
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>
        <button
          onClick={() => onSelectTopic(null)}
          className="mt-3 text-xs font-semibold text-[#17464C] hover:underline"
        >
          Explore Topics
        </button>
      </section>

      <hr className="border-slate-200/80" />

      {/* Community Highlights */}
      <section>
        <h3 className="text-sm font-bold text-slate-900 mb-1.5">
          Community Highlights
        </h3>
        <p className="text-xs font-semibold text-slate-800 mb-1">
          Helpful contribution
        </p>
        <p className="text-xs text-slate-600 leading-relaxed mb-2">
          Top peer mentors sharing weekly algorithm breakdowns and exam study
          guides across active cohorts.
        </p>
        <button className="text-xs font-semibold text-[#17464C] hover:underline">
          Explore Highlights
        </button>
      </section>

      <hr className="border-slate-200/80" />

      {/* Community Guidelines */}
      <section>
        <h3 className="text-sm font-bold text-slate-900 mb-1.5">
          Community Guidelines
        </h3>
        <p className="text-xs text-slate-600 leading-relaxed mb-2">
          Keep discussions respectful, cite your sources when answering
          technical questions, and support fellow learners.
        </p>
        <button className="text-xs font-semibold text-[#17464C] hover:underline">
          Read Guidelines
        </button>
      </section>
    </aside>
  );
}