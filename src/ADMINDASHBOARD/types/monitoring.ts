
export type ServiceStatus = "Operational" | "Degraded" | "Down";

export type AlertSeverity = "Critical" | "Warning" | "Info";

export interface SystemMetric {
  label: string;
  value: number;
  unit: string;
  status: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  status: ServiceStatus;
  uptime: string;
  responseTime: number;
}

export interface SystemAlert {
  id: string;
  title: string;
  description: string;
  severity: AlertSeverity;
  source: string;
  timestamp: string;
  resolved: boolean;
}

export interface PerformanceData {
  time: string;
  requests: number;
  errors: number;
  responseTime: number;
}
