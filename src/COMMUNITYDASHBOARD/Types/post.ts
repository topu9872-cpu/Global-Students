export type PostType = "question" | "text" | "image" | "study" | "resource";

export type CommentNode = {
  id: string;
  author: string;
  avatar: string;
  text: string;
  timeAgo: string;
  likes: number;
  likedByMe: boolean;
  replies: CommentNode[];
};

export type Post = {
  id: number;
  type: PostType;
  author: string;
  role?: string;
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

export const initialPosts: Post[] = [
  {
    id: 1,
    type: "question",
    author: "Sarah Ahmed",
    role: "CS Undergrad",
    avatar: "https://i.pravatar.cc/100?img=47",
    time: "12 min ago",
    title: "What's the best way to improve problem-solving skills in JavaScript?",
    content:
      "I've been learning JavaScript for a while, but I still struggle with breaking down complex problems. What approach works best for you when facing an unfamiliar algorithm?",
    likes: 24,
    comments: 2,
    category: "Programming",
    tags: ["JavaScript", "Learning", "ProblemSolving"],
  },
  {
    id: 2,
    type: "text",
    author: "Mehedi Hasan",
    role: "Frontend Mentor",
    avatar: "https://i.pravatar.cc/100?img=12",
    time: "35 min ago",
    content:
      "Consistency matters more than studying for 10 hours one day and doing nothing for the next three days. Small progress every day adds up—even 45 focused minutes beats burnout.",
    likes: 56,
    comments: 1,
    tags: ["StudyMotivation", "Productivity"],
  },
  {
    id: 3,
    type: "image",
    author: "Nusrat Jahan",
    role: "UI/UX Learner",
    avatar: "https://i.pravatar.cc/100?img=5",
    time: "1 hour ago",
    content:
      "Finally completed my study setup! A clean, distraction-free environment really helps me lock in for deep work sessions.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1000",
    likes: 89,
    comments: 1,
    tags: ["DeskSetup", "Focus"],
  },
  {
    id: 4,
    type: "study",
    author: "Alex Morgan",
    role: "Full-Stack Track",
    avatar: "https://i.pravatar.cc/100?img=33",
    time: "2 hours ago",
    title: "Completed 30 days of consistent learning!",
    content:
      "Finished my React fundamentals and built three small projects from scratch. Next goal: mastering Next.js App Router and server actions.",
    likes: 42,
    comments: 1,
    tags: ["React", "30DayChallenge"],
  },
  {
    id: 5,
    type: "resource",
    author: "David Kim",
    role: "Teaching Assistant",
    avatar: "https://i.pravatar.cc/100?img=68",
    time: "3 hours ago",
    title: "Complete JavaScript Learning Notes & Cheat Sheets",
    content:
      "Sharing my organized JavaScript notes covering closures, prototypes, array methods, and async/await patterns with annotated examples.",
    likes: 73,
    comments: 1,
    category: "PDF & Markdown Guide",
    tags: ["JavaScript", "Notes"],
  },
];

export const initialCommentsByPost: Record<number, CommentNode[]> = {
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
          text: "That makes splitting functions way less overwhelming. Thanks!",
          timeAgo: "4m",
          likes: 2,
          likedByMe: false,
          replies: [],
        },
      ],
    },
  ],
};