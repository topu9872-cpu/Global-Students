export type Tab = "posts" | "questions" | "about";

export const VALID_TABS: Tab[] = ["posts", "questions", "about"];

export const REPORT_REASONS = [
  "Sexual or explicit content",
  "Harassment or bullying",
  "Hate speech or discrimination",
  "Spam or misleading account",
  "Impersonation",
  "Violence or dangerous activity",
  "Self-harm or suicide",
  "Other",
] as const;

export type ReportReason = (typeof REPORT_REASONS)[number];

export interface UserProfile {
  id: number;
  name: string;
  username: string;
  role: string;
  bio: string;
  location: string;
  website: string;
  joined: string;
  followers: number;
  following: number;
  education: {
    institution: string;
    degree: string;
    field: string;
  } | null;
  interests: string[];
}

export interface ProfilePost {
  id: number;
  content: string;
  date: string;
  likes: number;
  comments: number;
}

export interface ProfileQuestion {
  id: number;
  title: string;
  tag: string;
  answers: number;
  date: string;
}

export const INITIAL_PROFILE: UserProfile = {
  id: 1,
  name: "Mehedi Hasan",
  username: "mehedi",
  role: "Student",
  bio: "Learning, building and sharing knowledge. Passionate about technology, programming and continuous improvement.",
  location: "Dhaka, Bangladesh",
  website: "mehedihasan.dev",
  joined: "November 2026",
  followers: 150,
  following: 80,
  education: {
    institution: "Govt. Barhamganj College",
    degree: "Higher Secondary Certificate",
    field: "Science",
  },
  interests: ["Web Development", "Programming", "Technology", "Science"],
};

export const SAMPLE_POSTS: ProfilePost[] = [
  {
    id: 1,
    content:
      "Started learning PostgreSQL database engineering. Understanding how databases work internally is becoming really interesting.",
    date: "2h ago",
    likes: 18,
    comments: 4,
  },
  {
    id: 2,
    content:
      "Consistency matters more than speed. Every day is an opportunity to learn something new and improve.",
    date: "1d ago",
    likes: 32,
    comments: 8,
  },
];

export const SAMPLE_QUESTIONS: ProfileQuestion[] = [
  {
    id: 1,
    title: "What is the difference between SQL and PostgreSQL?",
    tag: "Database",
    answers: 5,
    date: "2d ago",
  },
  {
    id: 2,
    title: "How does database indexing improve query performance?",
    tag: "Database",
    answers: 3,
    date: "4d ago",
  },
];