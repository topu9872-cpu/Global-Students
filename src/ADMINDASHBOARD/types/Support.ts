
export type SupportType =
  | "Support Request"
  | "Feedback"
  | "Bug Report"
  | "Feature Request";

export type SupportStatus =
  | "Open"
  | "In Progress"
  | "Resolved"
  | "Rejected"
  | "Planned"
  | "Completed"
  | "Archived";

export type SupportPriority = "Low" | "Medium" | "High" | "Urgent";

export interface SupportReply {
  id: string;
  sender: string;
  message: string;
  date: string;
  isAdmin: boolean;
}

export interface SupportItem {
  id: string;
  type: SupportType;
  subject: string;
  description: string;
  userName: string;
  userEmail: string;
  category: string;
  status: SupportStatus;
  priority: SupportPriority;
  rating?: number;
  assignedTo: string;
  createdAt: string;
  replies: SupportReply[];
}
