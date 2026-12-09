
export type ResourceType =
  | "Book"
  | "PDF"
  | "Course"
  | "Article"
  | "Video";

export type ResourceStatus =
  | "Published"
  | "Draft"
  | "Pending"
  | "Archived";

export interface Resource {
  id: string;
  title: string;
  author: string;
  category: string;
  type: ResourceType;
  status: ResourceStatus;
  downloads: number;
  createdAt: string;
}

export type ResourceFormData = Pick<
  Resource,
  "title" | "author" | "category" | "type"
>;
