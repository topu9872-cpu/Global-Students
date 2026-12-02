export interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  content: string;
  timestamp: string;
}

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
  iconName: "courses" | "hours" | "certificates" | "community" | "library";
  accentColor: string;
}
