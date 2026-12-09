
export type BillingCycle = "Monthly" | "Yearly" | "Lifetime";

export type SubscriptionStatus = "Active" | "Inactive" | "Archived";

export interface SubscriptionPlan {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  billingCycle: BillingCycle;
  subscribers: number;
  status: SubscriptionStatus;
  createdAt: string;
}
