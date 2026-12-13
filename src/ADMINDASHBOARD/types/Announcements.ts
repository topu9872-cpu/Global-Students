
export type AnnouncementAudience =
  | "All Users"
  | "Students"
  | "Teachers"
  | "Institutions"
  | "Self-Learners";

export type AnnouncementStatus = "Sent" | "Draft" | "Scheduled";

export type AnnouncementType =
  | "Announcement"
  | "Important Notice"
  | "Maintenance"
  | "Platform Update";

export interface Announcement {
  id: string;
  title: string;
  message: string;
  audience: AnnouncementAudience;
  type: AnnouncementType;
  status: AnnouncementStatus;
  recipients: number;
  readCount: number;
  createdAt: string;
}

export interface AnnouncementFormData {
  title: string;
  message: string;
  audience: AnnouncementAudience;
  type: AnnouncementType;
}
