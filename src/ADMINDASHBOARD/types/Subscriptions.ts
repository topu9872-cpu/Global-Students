export type SubscriptionStatus =
  | "Active"
  | "Trial"
  | "Past Due"
  | "Cancelled"
  | "Expired"
  | "Suspended";

export type BillingInterval = "Monthly" | "Yearly" | "Lifetime";

export type SubscriptionUserRole =
  | "Student"
  | "Teacher"
  | "Institution"
  | "Self-Learner";

export interface SubscriptionPlan {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  currency: string;
  features: string[];
  isActive: boolean;
  isPopular: boolean

}

export interface UserSubscription {
  id: string;
  userName: string;
  userEmail: string;
  userRole: SubscriptionUserRole;
  planName: string;
  amount: number;
  currency: string;
  interval: BillingInterval;
  status: SubscriptionStatus;
  startDate: string;
  nextBillingDate: string;
  country: string;
}