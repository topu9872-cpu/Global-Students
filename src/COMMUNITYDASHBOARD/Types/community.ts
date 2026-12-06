export type FeedTab = 'For You' | 'Following' | 'Recent' | 'Popular';

export interface Author {
  id: string;
  name: string;
  subtitle: string;
  avatar: string;
  isOnline?: boolean;
  isFollowing?: boolean;
}

export interface DiscussionPost {
  id: string;
  type: 'discussion';
  author: Author;
  timeAgo: string;
  title: string;
  excerpt: string;
  tags: string[];
  likes: number;
  comments: number;
  isLiked?: boolean;
  isSaved?: boolean;
}

export interface QuestionPost {
  id: string;
  type: 'question';
  isAnswered: boolean;
  title: string;
  excerpt: string;
  tags: string[];
  upvotes: number;
  isUpvoted?: boolean;
  isSaved?: boolean;
}

export interface StudyGroupPost {
  id: string;
  type: 'group';
  title: string;
  description: string;
  visibility: 'Public' | 'Private';
  membersCount: string;
  coverLabel: string;
  isJoined?: boolean;
  isSaved?: boolean;
}

export type FeedItem = DiscussionPost | QuestionPost | StudyGroupPost;