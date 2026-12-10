import type { LucideIcon } from "lucide-react";

export interface ChatMessage {
  id: string;
  role: "assistant" | "student";
  content: string;
  timestamp: string;
}

export type UserRole = "student" | "teacher" | "institution";

export interface QuickAction {
  label: string;
  icon: LucideIcon;
  prompt: string;
};

export interface ChatSession {
  id: string;
  title: string;
  date: string;
}

export interface StatMetric {
  id: string;
  label: string;
  value: string;
  trend: string;
  trendPositive?: boolean;
  icon: LucideIcon;
  href: string;
  accentColor: string;
}

export interface SidebarProps {
  isCollapsed: boolean;
  setIsCollapsed: (value: boolean) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (value: boolean) => void;
  sessions: ChatSession[];
  activeSessionId: string;
  pinnedSessionIds: string[];
  onSelectSession: (id: string) => void;
  onNewChat: () => void;
  onTogglePinSession: (id: string) => void;
  onRenameSession: (id: string, title: string) => void;
  onDeleteSession: (id: string) => void;
  onSettings?: () => void;
}

export interface AIStudyAssistantProps {
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
}

export interface TopBarProps {
  onOpenMobileSidebar?: () => void;
}

export type StoredStudyTimer = {
  durationMinutes: number;
  remainingSeconds: number;
  endTime: number | null;
};
