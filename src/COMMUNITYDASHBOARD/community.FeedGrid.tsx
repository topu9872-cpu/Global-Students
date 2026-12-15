"use client";

import React from "react";
import {
  DiscussionPost,
  QuestionPost,
  StudyGroupPost,
} from "./Types/community";
import {
  DiscussionCard,
  QuestionCard,
  StudyGroupCard,
} from "./community.FeedCards";

export type FeedItem =
  | { kind: "discussion"; data: DiscussionPost }
  | { kind: "question"; data: QuestionPost }
  | { kind: "group"; data: StudyGroupPost };

export function CommunityFeedGrid({
  items,
  onToggleFollow,
  onToggleLike,
  onToggleUpvote,
  onToggleJoin,
  onToggleSave,
  onSharePost,
}: {
  items: FeedItem[];
  onToggleFollow: (authorId: string) => void;
  onToggleLike: (id: string) => void;
  onToggleUpvote: (id: string) => void;
  onToggleJoin: (id: string) => void;
  onToggleSave: (id: string) => void;
  onSharePost?: (id: string, channel: string) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((item) => {
        if (item.kind === "discussion") {
          return (
            <DiscussionCard
              key={`disc-${item.data.id}`}
              post={item.data}
              onToggleFollow={onToggleFollow}
              onToggleLike={onToggleLike}
              onToggleSave={onToggleSave}
              onSharePost={onSharePost}
            />
          );
        }
        if (item.kind === "question") {
          return (
            <QuestionCard
              key={`q-${item.data.id}`}
              post={item.data}
              onToggleUpvote={onToggleUpvote}
              onToggleSave={onToggleSave}
              onSharePost={onSharePost}
            />
          );
        }
        return (
          <StudyGroupCard
            key={`grp-${item.data.id}`}
            group={item.data}
            onToggleJoin={onToggleJoin}
            onToggleSave={onToggleSave}
            onSharePost={onSharePost}
          />
        );
      })}
    </div>
  );
}