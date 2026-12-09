
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CheckCircle2, FileBarChart } from "lucide-react";

import type {
  Report,
  ReportPeriod,
  UserGrowthData,
  RevenueData,
  OpportunityData,
  ResourceData,
} from "./types/Reports";

import ReportFilters from "./reports.filters";
import ReportStatsCards from "./reports.stats";
import ReportCharts from "./reports.charts";
import ReportDetails from "./reports.details";
import ReportsTable from "./reports.table";

const userGrowthData: UserGrowthData[] = [
  { month: "Jan", students: 320, teachers: 35 },
  { month: "Feb", students: 420, teachers: 42 },
  { month: "Mar", students: 510, teachers: 48 },
  { month: "Apr", students: 620, teachers: 55 },
  { month: "May", students: 710, teachers: 61 },
  { month: "Jun", students: 850, teachers: 70 },
  { month: "Jul", students: 920, teachers: 76 },
  { month: "Aug", students: 1080, teachers: 82 },
  { month: "Sep", students: 1190, teachers: 90 },
  { month: "Oct", students: 1320, teachers: 98 },
  { month: "Nov", students: 1450, teachers: 105 },
  { month: "Dec", students: 1580, teachers: 112 },
];

const revenueData: RevenueData[] = [
  { month: "Jan", revenue: 12000 },
  { month: "Feb", revenue: 15500 },
  { month: "Mar", revenue: 18000 },
  { month: "Apr", revenue: 22000 },
  { month: "May", revenue: 25000 },
  { month: "Jun", revenue: 29000 },
  { month: "Jul", revenue: 32000 },
  { month: "Aug", revenue: 37000 },
  { month: "Sep", revenue: 41000 },
  { month: "Oct", revenue: 45000 },
  { month: "Nov", revenue: 49000 },
  { month: "Dec", revenue: 54000 },
];

const opportunityData: OpportunityData[] = [
  { type: "Scholarships", count: 45 },
  { type: "Internships", count: 32 },
  { type: "Jobs", count: 28 },
  { type: "Competitions", count: 18 },
  { type: "Events", count: 12 },
];

const resourceData: ResourceData[] = [
  { name: "Programming", downloads: 2450 },
  { name: "Mathematics", downloads: 1980 },
  { name: "English", downloads: 1650 },
  { name: "Science", downloads: 1420 },
  { name: "Business", downloads: 980 },
];

const periodCount: Record<ReportPeriod, number> = {
  "7d": 1,
  "30d": 1,
  "90d": 3,
  "12m": 12,
};

const initialReports: Report[] = [
  {
    id: "REP-001",
    name: "Monthly User Growth",
    description: "Platform user registration overview.",
    category: "Users",
    dateRange: "Nov 01 - Nov 30, 2026",
    generatedAt: "Dec 01, 2026",
    generatedBy: "Admin",
    format: "CSV",
    status: "Ready",
  },
  {
    id: "REP-002",
    name: "Subscription Revenue",
    description: "Subscription and revenue performance.",
    category: "Finance",
    dateRange: "Nov 01 - Nov 30, 2026",
    generatedAt: "Dec 02, 2026",
    generatedBy: "Admin",
    format: "PDF",
    status: "Ready",
  },
  {
    id: "REP-003",
    name: "Opportunity Performance",
    description: "Opportunity listings and applications.",
    category: "Opportunities",
    dateRange: "Oct 01 - Nov 30, 2026",
    generatedAt: "Dec 03, 2026",
    generatedBy: "Admin",
    format: "CSV",
    status: "Processing",
  },
  {
    id: "REP-004",
    name: "Resource Engagement",
    description: "Learning resource download statistics.",
    category: "Resources",
    dateRange: "Nov 01 - Nov 30, 2026",
    generatedAt: "Dec 04, 2026",
    generatedBy: "Admin",
    format: "CSV",
    status: "Ready",
  },
];

export default function ReportsPage() {
  const [period, setPeriod] = useState<ReportPeriod>("12m");
  const [reports, setReports] = useState<Report[]>(initialReports);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [toast, setToast] = useState("");

  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = (message: string) => {
    setToast(message);

    if (toastTimer.current) {
      clearTimeout(toastTimer.current);
    }

    toastTimer.current = setTimeout(() => {
      setToast("");
    }, 2500);
  };

  useEffect(() => {
    return () => {
      if (toastTimer.current) {
        clearTimeout(toastTimer.current);
      }
    };
  }, []);

  const visibleCount = periodCount[period];

  const filteredUserGrowth = useMemo(
    () => userGrowthData.slice(-visibleCount),
    [visibleCount]
  );

  const filteredRevenue = useMemo(
    () => revenueData.slice(-visibleCount),
    [visibleCount]
  );

  const stats = useMemo(() => {
    const newUsers = filteredUserGrowth.reduce(
      (total, item) => total + item.students + item.teachers,
      0
    );

    const totalRevenue = filteredRevenue.reduce(
      (total, item) => total + item.revenue,
      0
    );

    const totalOpportunities = opportunityData.reduce(
      (total, item) => total + item.count,
      0
    );

    return {
      totalUsers: 12850,
      newUsers,
      totalOpportunities,
      totalApplications: 3150,
      totalRevenue,
      revenueGrowth: 12.5,
    };
  }, [filteredUserGrowth, filteredRevenue]);

  const escapeCsv = (value: string | number) =>
    `"${String(value).replace(/"/g, '""')}"`;

  const downloadCsv = (filename: string, rows: (string | number)[][]) => {
    const csv = rows.map((row) => row.map(escapeCsv).join(",")).join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;
    link.click();

    URL.revokeObjectURL(url);
  };

  const handleExport = () => {
    const sections = [
      ["User Growth", "Month", "Students", "Teachers"],
      ...filteredUserGrowth.map((item) => [
        "User Growth",
        item.month,
        item.students,
        item.teachers,
      ]),
      [],
      ["Revenue", "Month", "Revenue (BDT)"],
      ...filteredRevenue.map((item) => [
        "Revenue",
        item.month,
        item.revenue,
      ]),
      [],
      ["Opportunity Distribution", "Category", "Count"],
      ...opportunityData.map((item) => [
        "Opportunity Distribution",
        item.type,
        item.count,
      ]),
      [],
      ["Resource Downloads", "Resource", "Downloads"],
      ...resourceData.map((item) => [
        "Resource Downloads",
        item.name,
        item.downloads,
      ]),
    ] as (string | number)[][];

    downloadCsv(`global-students-report-${period}.csv`, sections);
    showToast(`Report (${period}) exported successfully!`);
  };

  const handleDeleteReport = (id: string) => {
    if (!window.confirm("Are you sure you want to delete this report?")) {
      return;
    }

    setReports((current) =>
      current.filter((report) => report.id !== id)
    );

    setSelectedReport((current) =>
      current?.id === id ? null : current
    );

    showToast("Report deleted successfully.");
  };

  const handleDownloadReport = (report: Report) => {
    if (report.status !== "Ready") return;

    const rows: (string | number)[][] = [
      ["Report ID", report.id],
      ["Report Name", report.name],
      ["Description", report.description],
      ["Category", report.category],
      ["Date Range", report.dateRange],
      ["Generated By", report.generatedBy],
      ["Generated At", report.generatedAt],
      ["Format", report.format],
      ["Status", report.status],
    ];

    downloadCsv(`${report.id}.csv`, rows);
    showToast("Report downloaded successfully.");
  };

  return (
    <div className="min-h-screen bg-[#F5F8F7] text-slate-800">
      <main className="min-h-screen space-y-6 p-4 sm:p-6 lg:ml-64 lg:p-8">
        <header>
          <div className="mb-1 text-xs text-slate-400">
            Administration / Reports
          </div>

          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-[#E8F2EF] p-2 text-[#087B72]">
              <FileBarChart size={20} />
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-[#073B3A]">
              Reports & Analytics
            </h1>
          </div>

          <p className="mt-1 text-sm text-slate-500">
            Monitor platform performance, user activity, and business growth.
          </p>
        </header>

        <ReportFilters
          period={period}
          setPeriod={setPeriod}
          onExport={handleExport}
        />

        <ReportStatsCards stats={stats} />

        <ReportCharts
          userGrowth={filteredUserGrowth}
          revenue={filteredRevenue}
          opportunities={opportunityData}
          resources={resourceData}
        />

        <ReportsTable
          reports={reports}
          onView={setSelectedReport}
          onDownload={handleDownloadReport}
          onDelete={handleDeleteReport}
        />

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-bold text-[#073B3A]">
            Report Information
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Analytics and generated reports currently use demonstration data.
            Real database records and reporting calculations will be connected
            during backend development.
          </p>

          <p className="mt-3 text-xs text-slate-400">
            Data source: Mock data · Demo environment
          </p>
        </div>
      </main>

      <ReportDetails
        report={selectedReport}
        onClose={() => setSelectedReport(null)}
      />

      {toast && (
        <div className="fixed bottom-5 right-5 z-70 flex items-center gap-2 rounded-xl bg-[#073B3A] px-5 py-3 text-sm font-medium text-white shadow-xl">
          <CheckCircle2 size={17} />
          {toast}
        </div>
      )}
    </div>
  );
}
