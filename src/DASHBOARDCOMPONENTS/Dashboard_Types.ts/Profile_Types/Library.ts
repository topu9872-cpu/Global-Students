export type ResourceType = "Book" | "Article" | "PDF" | "Course" | "Notes";

export interface LibraryResource {
  id: string;
  title: string;
  author: string;
  description?: string;
  type: ResourceType;
  dateAdded: string;
  rating: string;
  coverBg: string;
  coverTextColor: string;
  coverLabel: string;
  initialSaved?: boolean;
  attachment?: File;
}


export type ReaderTheme = 'light' | 'eye-care' | 'dark';
export type FontFamily = 'sans' | 'serif' | 'mono';
export type ReadingWidth = 'narrow' | 'medium' | 'wide';

export interface Chapter {
  id: string;
  number: number;
  title: string;
  startPage: number;
  progress: number;
  sections: { id: string; title: string; page: number }[];
}

export interface HighlightItem {
  id: string;
  text: string;
  page: number;
}
