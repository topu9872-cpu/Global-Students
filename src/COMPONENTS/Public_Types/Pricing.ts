import type { ReactNode } from "react";

export interface PricingPlan {
  id: string;
  billingCycle: "monthly" | "yearly";
  name: string;
  description: string;
  price: string;
  period: string;
  badge?: string;
  saveTag?: string;
  isPopular?: boolean;
  icon: ReactNode;
  features: string[];
  buttonText: string;
}

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
  avatar: string;
}
