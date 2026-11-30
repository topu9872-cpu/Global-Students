import type { FormEventHandler, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import type { ProfileSocialLink } from "./ProfilePage";

export type EditProfileTabId =
  | "personal"
  | "academic"
  | "preferences"
  | "social";

export type EditProfileTab = {
  id: EditProfileTabId;
  label: string;
  Icon: LucideIcon;
};

export type ProfileForm = {
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  country: string;
  city: string;
  bio: string;
  photo: string;
  university: string;
  studyLevel: string;
  fieldOfStudy: string;
  graduationYear: string;
  interests: string;
  visibility: string;
  language: string;
  emailUpdates: boolean;
  socialLinks: ProfileSocialLink[];
};

export type ProfileFieldUpdater = <K extends keyof ProfileForm>(
  key: K,
  value: ProfileForm[K],
) => void;

export type EditProfileFormProps = {
  form: ProfileForm;
  activeTab: EditProfileTabId;
  onTabChange: (tab: EditProfileTabId) => void;
  onUpdateField: ProfileFieldUpdater;
  onSubmit: FormEventHandler<HTMLFormElement>;
  onReset: () => void;
  saved: boolean;
  saveError: string;
};

export type ProfileEditFieldProps = {
  label: string;
  htmlFor: string;
  required?: boolean;
  children: ReactNode;
};
