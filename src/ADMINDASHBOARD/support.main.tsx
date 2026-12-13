
"use client";

import { useState } from "react";
import {
  Headset,
  MessageSquareText,
  Bug,
  Lightbulb,
  Archive,
} from "lucide-react";


import { SupportItem } from "@/ADMINDASHBOARD/types/Support";
import SupportOverview from "./support.overview";
import SupportManagement from "./support.management";

export const initialSupportItems: SupportItem[] = [
  {
    id: "SUP-1001",
    type: "Support Request",
    subject: "Unable to access my account",
    description: "I cannot log in to my account even after resetting my password.",
    userName: "Rahim Ahmed",
    userEmail: "rahim@example.com",
    category: "Account",
    status: "Open",
    priority: "High",
    assignedTo: "Unassigned",
    createdAt: "2026-12-12",
    replies: [],
  },
  {
    id: "SUP-1002",
    type: "Support Request",
    subject: "Payment was unsuccessful",
    description: "My subscription payment failed, but the amount was deducted.",
    userName: "Sarah Khan",
    userEmail: "sarah@example.com",
    category: "Payments",
    status: "In Progress",
    priority: "Urgent",
    assignedTo: "Admin",
    createdAt: "2026-12-11",
    replies: [
      {
        id: "R-1",
        sender: "Admin",
        message: "We are checking your payment status.",
        date: "2026-12-12",
        isAdmin: true,
      },
    ],
  },
  {
    id: "SUP-1003",
    type: "Feedback",
    subject: "Great learning experience",
    description: "I really like the study planner and focus timer.",
    userName: "John Smith",
    userEmail: "john@example.com",
    category: "General",
    status: "Open",
    priority: "Low",
    rating: 5,
    assignedTo: "Unassigned",
    createdAt: "2026-12-10",
    replies: [],
  },
  {
    id: "SUP-1004",
    type: "Bug Report",
    subject: "Study planner is not loading",
    description: "The study planner page keeps showing a loading screen.",
    userName: "Nusrat Jahan",
    userEmail: "nusrat@example.com",
    category: "Study Planner",
    status: "In Progress",
    priority: "High",
    assignedTo: "Admin",
    createdAt: "2026-12-09",
    replies: [],
  },
  {
    id: "SUP-1005",
    type: "Feature Request",
    subject: "Add group study rooms",
    description: "It would be useful to have group study rooms with friends.",
    userName: "Alex Martin",
    userEmail: "alex@example.com",
    category: "Community",
    status: "Planned",
    priority: "Medium",
    assignedTo: "Admin",
    createdAt: "2026-12-08",
    replies: [],
  },
  {
    id: "SUP-1006",
    type: "Bug Report",
    subject: "Profile image upload issue",
    description: "I cannot upload a new profile image.",
    userName: "Ayesha Rahman",
    userEmail: "ayesha@example.com",
    category: "Profile",
    status: "Resolved",
    priority: "Medium",
    assignedTo: "Admin",
    createdAt: "2026-12-07",
    replies: [],
  },
];


type Tab =
  | "Overview"
  | "Support Requests"
  | "Feedback"
  | "Bug Reports"
  | "Feature Requests"
  | "Archived";

const tabs: {
  label: Tab;
  icon: React.ElementType;
}[] = [
  { label: "Overview", icon: Headset },
  { label: "Support Requests", icon: MessageSquareText },
  { label: "Feedback", icon: MessageSquareText },
  { label: "Bug Reports", icon: Bug },
  { label: "Feature Requests", icon: Lightbulb },
  { label: "Archived", icon: Archive },
];

export default function SupportPage() {
  const [activeTab, setActiveTab] = useState<Tab>("Overview");
  const [items, setItems] = useState<SupportItem[]>(initialSupportItems);

  return (
    <main className="space-y-6 ">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <Headset className="text-teal-600" size={23} />
            <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
              Support & Feedback
            </h1>
          </div>

          <p className="mt-2 text-sm text-gray-500">
            Manage user support requests, feedback, bug reports and feature suggestions.
          </p>
        </div>
      </div>

      <div className="overflow-x-auto border-b border-gray-200 dark:border-gray-800">
        <div className="flex min-w-max gap-6">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.label;

            return (
              <button
                key={tab.label}
                onClick={() => setActiveTab(tab.label)}
                className={`flex items-center gap-2 border-b-2 px-1 pb-3 text-sm font-medium transition ${
                  isActive
                    ? "border-teal-600 text-teal-700 dark:text-teal-400"
                    : "border-transparent text-gray-500 hover:text-gray-900 dark:hover:text-white"
                }`}
              >
                <Icon size={17} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {activeTab === "Overview" ? (
        <SupportOverview items={items} />
      ) : (
        <SupportManagement
          section={activeTab}
          items={items}
          setItems={setItems}
        />
      )}
    </main>
  );
}
