import type { ReactNode } from "react";

export interface StatItem {
  id: string;
  value: string;
  label: string;
  icon: ReactNode;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: ReactNode;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  rating: number;
  name: string;
  role: string;
  avatar: string;
}

export interface RoadmapItem {
  id: string;
  title: string;
  description: string;
  icon: ReactNode;
}