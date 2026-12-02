"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import type {
  ChatMessage,
  ChatSession,
} from "./Dashboard_Types.ts/MainDashbord";
import Sidebar from "./dashboard.Sidebar";
import DashboardNavBar from "@/COMPONENTS/Shere/dashboardNavBar";
import AIStudyAssistant from "./dashbord.AIStudyAssistant";
import StatsColumn from "./dashboard.StatsColumn";
import BottomWidgets from "./dashboard.BottomWidgets";
import StudyTimer from "./dashboard.StudyTimer";

const initialSessions: ChatSession[] = [
  { id: "1", title: "Photosynthesis & Cellular Energy", date: "Today" },
  { id: "2", title: "DAAD Scholarship Essay Review", date: "Yesterday" },
  { id: "3", title: "Calculus II Integration Quiz", date: "Nov 28" },
];

const initialMessages: ChatMessage[] = [
  {
    id: "welcome-1",
    role: "assistant",
    content: "Hi! Mehedi Hasan Topu! ",
    timestamp: "Just now",
  },
  {
    id: "welcome-2",
    role: "assistant",
    content:
      " I'm your AI Study Assistant. Ask me anything about your studies, courses, or career journey. ✨",
    timestamp: "Just now",
  },
];

const DashboardMain = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const [sessions, setSessions] = useState<ChatSession[]>(initialSessions);
  const [pinnedSessionIds, setPinnedSessionIds] = useState<string[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string>("1");
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);

  const handleTogglePinSession = (id: string) => {
    setPinnedSessionIds((pinnedIds) =>
      pinnedIds.includes(id)
        ? pinnedIds.filter((pinnedId) => pinnedId !== id)
        : [...pinnedIds, id],
    );
  };

  const handleRenameSession = (id: string, title: string) => {
    setSessions((currentSessions) =>
      currentSessions.map((session) =>
        session.id === id ? { ...session, title } : session,
      ),
    );
  };

  const handleDeleteSession = (id: string) => {
    const remainingSessions = sessions.filter((session) => session.id !== id);
    setSessions(remainingSessions);
    setPinnedSessionIds((pinnedIds) =>
      pinnedIds.filter((pinnedId) => pinnedId !== id),
    );

    if (activeSessionId === id) {
      setActiveSessionId(remainingSessions[0]?.id ?? "");
      setMessages(initialMessages);
    }
  };

  const handleNewChat = () => {
    const newId = Date.now().toString();
    const newSession: ChatSession = {
      id: newId,
      title: "New Study Session",
      date: "Just now",
    };
    setSessions([newSession, ...sessions]);
    setActiveSessionId(newId);
    setMessages(initialMessages);
    setIsMobileSidebarOpen(false);
  };

  const handleSendMessage = (text: string) => {
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: text,
      timestamp: "Just now",
    };

    const botReply: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: `Here is a structured breakdown for "${text}": Focus on core concepts first, test yourself with active recall, and review key formulas or definitions before moving to the next module.`,
      timestamp: "Just now",
    };

    setMessages((prev) => [...prev, userMsg, botReply]);

    // Update current session title if it's still default
    setSessions((prev) =>
      prev.map((s) =>
        s.id === activeSessionId && s.title === "New Study Session"
          ? { ...s, title: text.slice(0, 32) + (text.length > 32 ? "..." : "") }
          : s,
      ),
    );
  };

  return (
    <div className="min-h-screen bg-(--page-bg) flex text-(--text-primary)">
      {/* Left Gemini/ChatGPT Style Sidebar */}
      <Sidebar
        isCollapsed={isSidebarCollapsed}
        setIsCollapsed={setIsSidebarCollapsed}
        isMobileOpen={isMobileSidebarOpen}
        setIsMobileOpen={setIsMobileSidebarOpen}
        sessions={sessions}
        activeSessionId={activeSessionId}
        pinnedSessionIds={pinnedSessionIds}
        onSelectSession={(id) => {
          setActiveSessionId(id);
          setIsMobileSidebarOpen(false);
        }}
        onNewChat={handleNewChat}
        onTogglePinSession={handleTogglePinSession}
        onRenameSession={handleRenameSession}
        onDeleteSession={handleDeleteSession}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <DashboardNavBar
          onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
        />
        <main className="mx-auto w-full min-w-0 flex-1 space-y-5 p-3 sm:p-4 lg:p-6">
          {/* Hero Welcome Banner (Without Header Student Image) */}
          <section className="relative overflow-hidden px-6  sm:px-8  "></section>

          {/* Middle Section: AI Study Assistant + Right Stats Column */}
          <section className="grid min-w-0 grid-cols-1 items-stretch gap-5 xl:grid-cols-12">
            <div className="w-full min-w-0 xl:col-span-8">
              <AIStudyAssistant
                messages={messages}
                onSendMessage={handleSendMessage}
              />
            </div>

            <div className="flex min-w-0 flex-col gap-3 xl:col-span-4">
              <StudyTimer />
              <StatsColumn />
            </div>
          </section>

          {/* Bottom Section: Analytics, Calendar, Opportunity & Premium */}
          <BottomWidgets />
        </main>
      </div>
    </div>
  );
};

export default DashboardMain;
