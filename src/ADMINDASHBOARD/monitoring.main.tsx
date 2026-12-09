
"use client";

import { useState } from "react";
import { Activity, RefreshCw, CheckCircle2 } from "lucide-react";
import { PerformanceData, Service, SystemAlert } from "./types/monitoring";
import MonitoringStats from "./moniroring.stats";
import ResourceUsage from "./moniroring.resource-usage";
import PerformanceCharts from "./monitoring.performance-charts";
import ServicesStatus from "./monitoring.services-status";
import SystemAlerts from "./monitoring.system-alerts";


const initialServices: Service[] = [
  {
    id: "SRV-001",
    name: "Web Application",
    description: "Next.js application service",
    status: "Operational",
    uptime: "99.98%",
    responseTime: 120,
  },
  {
    id: "SRV-002",
    name: "API Gateway",
    description: "Backend API service",
    status: "Operational",
    uptime: "99.95%",
    responseTime: 180,
  },
  {
    id: "SRV-003",
    name: "PostgreSQL",
    description: "Primary database service",
    status: "Operational",
    uptime: "99.99%",
    responseTime: 35,
  },
  {
    id: "SRV-004",
    name: "Redis Cache",
    description: "Caching and session service",
    status: "Degraded",
    uptime: "98.80%",
    responseTime: 240,
  },
  {
    id: "SRV-005",
    name: "AI Service",
    description: "AI processing service",
    status: "Operational",
    uptime: "99.50%",
    responseTime: 320,
  },
];

const initialAlerts: SystemAlert[] = [
  {
    id: "ALT-001",
    title: "High memory usage",
    description: "Memory utilization has exceeded the warning threshold.",
    severity: "Warning",
    source: "Server",
    timestamp: "10 minutes ago",
    resolved: false,
  },
  {
    id: "ALT-002",
    title: "Redis response delay",
    description: "Cache response time is higher than normal.",
    severity: "Warning",
    source: "Redis Cache",
    timestamp: "25 minutes ago",
    resolved: false,
  },
  {
    id: "ALT-003",
    title: "Database backup completed",
    description: "Scheduled database backup completed successfully.",
    severity: "Info",
    source: "Database",
    timestamp: "1 hour ago",
    resolved: true,
  },
];

const performanceData: PerformanceData[] = [
  { time: "00:00", requests: 1200, errors: 12, responseTime: 120 },
  { time: "04:00", requests: 900, errors: 8, responseTime: 110 },
  { time: "08:00", requests: 2100, errors: 22, responseTime: 145 },
  { time: "12:00", requests: 3200, errors: 35, responseTime: 180 },
  { time: "16:00", requests: 2800, errors: 18, responseTime: 155 },
  { time: "20:00", requests: 1900, errors: 10, responseTime: 125 },
];

export default function MonitoringPage() {
  const [services] = useState<Service[]>(initialServices);
  const [alerts, setAlerts] = useState<SystemAlert[]>(initialAlerts);
  const [metrics] = useState({
    cpu: 42,
    memory: 68,
    disk: 54,
  });

  const [lastUpdated, setLastUpdated] = useState("Just now");
  const [toast, setToast] = useState("");

  const activeAlerts = alerts.filter((alert) => !alert.resolved).length;

  const resolveAlert = (id: string) => {
    setAlerts((current) =>
      current.map((alert) =>
        alert.id === id ? { ...alert, resolved: true } : alert
      )
    );

    setToast("Alert resolved successfully.");

    setTimeout(() => setToast(""), 2500);
  };

  const handleRefresh = () => {
    setLastUpdated("Just now");
    setToast("Monitoring data refreshed.");

    setTimeout(() => setToast(""), 2500);
  };

  return (
    <main className="min-h-screen space-y-6 bg-[#F5F8F7] p-4 text-slate-800 sm:p-6 lg:ml-64 lg:p-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="mb-1 text-xs text-slate-400">
            Administration / System Monitoring
          </p>

          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-[#E8F2EF] p-2 text-[#087B72]">
              <Activity size={20} />
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-[#073B3A]">
              System Monitoring
            </h1>
          </div>

          <p className="mt-1 text-sm text-slate-500">
            Monitor infrastructure health, service performance, and system alerts.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-400">
            Updated: {lastUpdated}
          </span>

          <button
            onClick={handleRefresh}
            className="flex items-center gap-2 rounded-lg bg-[#073B3A] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#0B514E]"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>
      </header>

      <MonitoringStats
        stats={{
          uptime: "99.98%",
          requests: 12450,
          responseTime: 145,
          activeAlerts,
        }}
      />

      <div className="grid gap-6 xl:grid-cols-2">
        <ResourceUsage metrics={metrics} />
        <PerformanceCharts data={performanceData} />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <ServicesStatus services={services} />
        <SystemAlerts alerts={alerts} onResolve={resolveAlert} />
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <p className="text-xs leading-6 text-slate-500">
          Monitoring data is currently simulated for the frontend prototype.
          Live CPU, memory, database, API, and service metrics will require
          backend monitoring integrations when infrastructure is available.
        </p>
      </div>

      {toast && (
        <div className="fixed bottom-5 right-5 z-70 flex items-center gap-2 rounded-xl bg-[#073B3A] px-5 py-3 text-sm font-medium text-white shadow-xl">
          <CheckCircle2 size={17} />
          {toast}
        </div>
      )}
    </main>
  );
}
