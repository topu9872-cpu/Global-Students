export type TabType = "Discover" | "My Groups" | "Created";

export type StudyGroup = {
  id: number;
  name: string;
  description: string;
  category: string;
  members: number;
  visibility: "Public" | "Private";
  image: string;
  joined: boolean;
  owner: string;
};

export const TAB_PARAM_MAP: Record<string, TabType> = {
  discover: "Discover",
  joined: "My Groups",
  created: "Created",
};

export const TAB_TO_PARAM: Record<TabType, string> = {
  Discover: "discover",
  "My Groups": "joined",
  Created: "created",
};

export const initialGroups: StudyGroup[] = [
  {
    id: 1,
    name: "Frontend Developers",
    description:
      "Learn React, Next.js and modern frontend development together.",
    category: "Programming",
    members: 248,
    visibility: "Public",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=700",
    joined: true,
    owner: "Sarah Ahmed",
  },
  {
    id: 2,
    name: "IELTS Preparation",
    description: "Practice English speaking, writing, listening and reading.",
    category: "Language",
    members: 186,
    visibility: "Public",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=700",
    joined: false,
    owner: "David Kim",
  },
  {
    id: 3,
    name: "Data Science Learners",
    description:
      "Explore Python, statistics, machine learning and data analysis.",
    category: "Technology",
    members: 124,
    visibility: "Public",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700",
    joined: false,
    owner: "Alex Morgan",
  },
  {
    id: 4,
    name: "University Exam Prep",
    description: "Prepare for upcoming university admission examinations.",
    category: "Education",
    members: 320,
    visibility: "Private",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=700",
    joined: true,
    owner: "Nusrat Jahan",
  },
  {
    id: 5,
    name: "UI/UX Design Community",
    description: "Share designs, get feedback and improve your design skills.",
    category: "Design",
    members: 92,
    visibility: "Public",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=700",
    joined: false,
    owner: "Michael Lee",
  },
  {
    id: 6,
    name: "Physics Study Circle",
    description: "Discuss physics concepts and solve problems together.",
    category: "Science",
    members: 76,
    visibility: "Public",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=700",
    joined: false,
    owner: "Emma Wilson",
  },
];