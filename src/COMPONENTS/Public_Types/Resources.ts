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
  tag: string;
  title: string;
  date: string;
  views: string;
  image: string;
}
