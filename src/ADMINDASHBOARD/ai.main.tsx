
import { Sparkles } from "lucide-react";
import AIOverview from "./ai.overview";
import AIManagement from "./ai.management";


import type {
  AIProvider,
  AIModel,
  AIFeature,
  AILog,
} from "@/ADMINDASHBOARD/types/AI";

export const aiProviders: AIProvider[] = [
  { id: "1", name: "OpenAI", status: "Active", models: 3 },
  { id: "2", name: "Google Gemini", status: "Active", models: 2 },
  { id: "3", name: "Anthropic", status: "Inactive", models: 0 },
];

export const aiModels: AIModel[] = [
  {
    id: "1",
    name: "GPT-4.1",
    provider: "OpenAI",
    status: "Active",
    type: "Text",
  },
  {
    id: "2",
    name: "GPT-4.1 Mini",
    provider: "OpenAI",
    status: "Active",
    type: "Text",
  },
  {
    id: "3",
    name: "Gemini 2.5 Flash",
    provider: "Google Gemini",
    status: "Active",
    type: "Text",
  },
  {
    id: "4",
    name: "Gemini 2.5 Pro",
    provider: "Google Gemini",
    status: "Inactive",
    type: "Text",
  },
  {
    id: "5",
    name: "Text Embedding",
    provider: "OpenAI",
    status: "Active",
    type: "Embedding",
  },
];

export const aiFeatures: AIFeature[] = [
  {
    id: "1",
    name: "AI Study Planner",
    description: "Generate personalized study plans.",
    enabled: true,
  },
  {
    id: "2",
    name: "AI PDF Assistant",
    description: "Extract learning suggestions from PDFs.",
    enabled: true,
  },
  {
    id: "3",
    name: "AI Writing Assistant",
    description: "Help students improve their writing.",
    enabled: true,
  },
  {
    id: "4",
    name: "AI Learning Assistant",
    description: "Answer learning-related questions.",
    enabled: false,
  },
];

export const aiLogs: AILog[] = [
  {
    id: "REQ-1001",
    feature: "AI Study Planner",
    provider: "OpenAI",
    model: "GPT-4.1 Mini",
    status: "Success",
    tokens: 1250,
    date: "2026-12-14 10:30",
  },
  {
    id: "REQ-1002",
    feature: "AI PDF Assistant",
    provider: "Google Gemini",
    model: "Gemini 2.5 Flash",
    status: "Success",
    tokens: 3200,
    date: "2026-12-14 10:15",
  },
  {
    id: "REQ-1003",
    feature: "AI Learning Assistant",
    provider: "OpenAI",
    model: "GPT-4.1",
    status: "Failed",
    tokens: 0,
    date: "2026-12-14 09:45",
  },
  {
    id: "REQ-1004",
    feature: "AI Writing Assistant",
    provider: "OpenAI",
    model: "GPT-4.1 Mini",
    status: "Success",
    tokens: 850,
    date: "2026-12-14 09:20",
  },
];

const AIManagementPage = () => {
  return (
    <div className="space-y-7">
      <div>
        <div className="flex items-center gap-2">
          <Sparkles size={24} className="text-sky-600" />
          <h1 className="text-2xl font-semibold text-gray-900">
            AI Management
          </h1>
        </div>
        <p className="mt-2 text-sm text-gray-500">
          Manage AI providers, models, features, usage and request logs.
        </p>
      </div>

      <AIOverview />
      <AIManagement />
    </div>
  );
};

export default AIManagementPage;