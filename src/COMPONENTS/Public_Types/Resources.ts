import type { ReactNode } from "react";

export interface ResourceCategory {
  id: string;
  title: string;
  description: string;
  actionText: string;
  iconBg: string;
  icon: ReactNode;
}

export interface FeaturedResource {
  id: string;
  categoryId: string;
  tag: string;
  title: string;
  description: string;
  date: string;
  views: string;
}
