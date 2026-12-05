"use client";

import React, { useState } from "react";
import { Calendar, Clock, Target, Trophy, Plus, X } from "lucide-react";
import type {
  CalendarSession,
  LearningGoal,
  Priority,
  TaskItem,
} from "./Dashboard_Types.ts/Plan";
import { INITIAL_GOALS, INITIAL_TASKS } from "./Learning-Plan.CircularProgress";
import LearningPlanSchedule from "./Learning-Plan.Schedule";
import LearningPlanGoalsTasks from "./Learning-Plan.GoalsTasks";
import MonthCalendar from "@/COMPONENTS/Shere/MonthCalendar";
import {
  formatTimeRange,
  getScheduledTasksForDate,
  useCurrentDate,
  useLearningSchedule,
} from "./Learning-Plan.ScheduleStore";
import Link from "next/link";

const WEEKDAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
const FORM_LABEL_CLASS = "mb-1 block text-xs font-bold text-(--text-secondary)";
const FORM_INPUT_CLASS =
  "w-full rounded-xl border border-(--border-color) bg-(--card-bg) px-3.5 py-2 text-sm text-(--text-primary) focus:border-(--accent-color) focus:outline-none";

type QuickAction = "session" | "goal" | "task";

const QUICK_ACTION_TITLES: Record<QuickAction, string> = {
  session: "Create Study Session",
  goal: "Add Learning Goal",
  task: "Schedule Assignment",
};

const QUICK_ACTION_PLACEHOLDERS: Record<QuickAction, string> = {
  session: "e.g., Data Structures",
  goal: "e.g., Master TypeScript",
  task: "e.g., Complete Lab Report",
};

export default function LearningPlannerPage({
  backButton,
}: {
  backButton: React.ReactNode;
}) {
  const { calendarSessions, occurrences, updateCalendarSessions } =
    useLearningSchedule();
  const currentDate = useCurrentDate();
  const todayScheduledTasks = currentDate
    ? getScheduledTasksForDate(calendarSessions, occurrences, currentDate)
    : [];
  const [goals, setGoals] = useState<LearningGoal[]>(INITIAL_GOALS);
  const [tasks, setTasks] = useState<TaskItem[]>(INITIAL_TASKS);
  const [isFullCalendarOpen, setIsFullCalendarOpen] = useState(false);
  const [showAllTodaySchedule, setShowAllTodaySchedule] = useState(false);

  // Simple Modal State for Quick Actions
  const [activeModal, setActiveModal] = useState<QuickAction | null>(null);
  const [newTitle, setNewTitle] = useState("");
  const [newSubtitle, setNewSubtitle] = useState("");
  const [newSessionTopic, setNewSessionTopic] = useState("");
  const [newSessionDayIndex, setNewSessionDayIndex] = useState<number | null>(
    null,
  );
  const [newSessionTime, setNewSessionTime] = useState("18:00");
  const [newSessionDuration, setNewSessionDuration] = useState(60);
  const [newPriority, setNewPriority] = useState<Priority>("Medium");

  const closeModal = () => setActiveModal(null);

  // Toggle task completion
  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  // Handle Quick Action Form Submission
  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    if (activeModal === "session") {
      const [hour, minute] = newSessionTime.split(":").map(Number);
      const startMinutes = hour * 60 + minute;
      const created: CalendarSession = {
        id: `session-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        title: newTitle.trim(),
        topic: newSessionTopic.trim() || undefined,
        timeRange: formatTimeRange(startMinutes, newSessionDuration),
        dayIndex:
          newSessionDayIndex ??
          (currentDate ? (currentDate.getDay() + 6) % 7 : 0),
        startSlotIndex: Math.max(
          0,
          Math.min(5, Math.floor((startMinutes - 8 * 60) / 120)),
        ),
        spanSlots: Math.max(1, Math.ceil(newSessionDuration / 120)),
        color: "blue",
      };
      updateCalendarSessions((sessions) => [...sessions, created]);
    } else if (activeModal === "goal") {
      const created: LearningGoal = {
        id: `goal-${Date.now()}`,
        title: newTitle,
        targetDate: newSubtitle || "Dec 31, 2025",
        progress: 25,
        color: "#4B8B6F",
        trackColor: "#E4EFEA",
      };
      setGoals((prev) => [...prev, created]);
    } else if (activeModal === "task") {
      const created: TaskItem = {
        id: `task-${Date.now()}`,
        title: newTitle,
        subject: newSubtitle || "General Study",
        dueDate: "Nov 22, 2025",
        priority: newPriority,
        completed: false,
      };
      setTasks((prev) => [...prev, created]);
    }

    setNewTitle("");
    setNewSubtitle("");
    setNewSessionTopic("");
    setNewSessionDayIndex(null);
    setNewSessionTime("18:00");
    setNewSessionDuration(60);
    closeModal();
  };

  const remainingDeadlines = tasks.filter((t) => !t.completed).length;
  const activeSessionDayIndex =
    newSessionDayIndex ?? (currentDate ? (currentDate.getDay() + 6) % 7 : 0);
  const summaryCards = [
    {
      label: "Today's Sessions",
      value: String(todayScheduledTasks.length).padStart(2, "0"),
      caption: "scheduled",
      Icon: Calendar,
      iconClassName: "bg-[#EFE9FB] text-[#7854C7]",
    },
    {
      label: "Weekly Learning",
      value: "12h 30m",
      caption: "↑ +20%",
      Icon: Clock,
      iconClassName: "bg-[#E5F3EC] text-[#3D8B68]",
      captionClassName: "text-xs font-bold text-[#3D8B68]",
    },
    {
      label: "Active Goals",
      value: String(goals.length + 1).padStart(2, "0"),
      caption: "goals",
      Icon: Target,
      iconClassName: "bg-[#FCE9E6] text-[#D45B47]",
    },
    {
      label: "Upcoming Deadlines",
      value: String(remainingDeadlines).padStart(2, "0"),
      caption: "remaining",
      Icon: Trophy,
      iconClassName: "bg-[#FDF1E4] text-[#D6893E]",
    },
  ];

  return (
    <div className="min-h-screen bg-(--page-bg) text-(--text-primary) font-sans pb-12">
      <main className="max-w-345 mx-auto px-6 pt-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            {backButton}
            <div className="min-w-0">
              <h1 className="text-lg font-bold tracking-tight text-(--text-primary) sm:text-xl">
                Learning Planner
              </h1>
              <p className="text-xs text-(--text-secondary)">
                Plan your learning, manage your time, and reach your goals.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href={'/create-plan'}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-(--accent-color) px-3 text-xs font-semibold text-white shadow-sm transition hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-color) focus-visible:ring-offset-2 sm:px-4 sm:text-sm"
            >
              <Plus className="h-4 w-4" />
              Create New Plan
            </Link>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => setIsFullCalendarOpen(true)}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-(--border-color) bg-(--card-bg) px-3 text-xs font-semibold text-(--text-primary) shadow-sm transition hover:bg-(--accent-soft) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-color) focus-visible:ring-offset-2 sm:px-4 sm:text-sm"
            >
              <Calendar className="h-4 w-4" />
              View Full Calendar
            </button>
          </div>
        </div>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {summaryCards.map(
            ({
              label,
              value,
              caption,
              Icon,
              iconClassName,
              captionClassName,
            }) => (
              <div
                key={label}
                className="bg-(--card-bg) rounded-2xl p-5 shadow-[0_2px_10px_rgba(20,35,75,0.03)] border border-(--border-color) flex items-center justify-between hover:border-(--accent-color) transition"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center ${iconClassName}`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-(--text-secondary)">
                      {label}
                    </p>
                    <div className="flex items-baseline gap-2 mt-0.5">
                      <span className="text-2xl font-extrabold text-(--text-primary)">
                        {value}
                      </span>
                      <span
                        className={
                          captionClassName ?? "text-xs text-(--text-secondary)"
                        }
                      >
                        {caption}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ),
          )}
        </section>

        <LearningPlanSchedule
          calendarSessions={calendarSessions}
          occurrences={occurrences}
          currentDate={currentDate}
          showAllTodaySchedule={showAllTodaySchedule}
          onToggleTodaySchedule={() =>
            setShowAllTodaySchedule((showAll) => !showAll)
          }
        />

        <LearningPlanGoalsTasks
          goals={goals}
          tasks={tasks}
          onToggleTask={toggleTask}
          onOpenModal={setActiveModal}
          onManageCalendar={() => setIsFullCalendarOpen(true)}
        />
      </main>

      <MonthCalendar
        isOpen={isFullCalendarOpen}
        onClose={() => setIsFullCalendarOpen(false)}
      />

      {/* INTERACTIVE QUICK-ADD MODAL */}
      {activeModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-(--card-bg) rounded-2xl max-w-md w-full p-6 shadow-xl border border-(--border-color)">
            <div className="flex items-center justify-between pb-3 border-b border-(--border-color)">
              <h4 className="text-base font-extrabold text-(--text-primary)">
                {QUICK_ACTION_TITLES[activeModal]}
              </h4>
              <button
                type="button"
                onClick={closeModal}
                className="text-(--text-secondary) hover:text-(--text-primary)"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleModalSubmit} className="mt-4 space-y-4">
              <div>
                <label className={FORM_LABEL_CLASS}>Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder={QUICK_ACTION_PLACEHOLDERS[activeModal]}
                  className={FORM_INPUT_CLASS}
                />
              </div>

              {activeModal === "session" ? (
                <>
                  <div>
                    <label className={FORM_LABEL_CLASS}>
                      Topic or chapter (optional)
                    </label>
                    <input
                      type="text"
                      value={newSessionTopic}
                      onChange={(event) =>
                        setNewSessionTopic(event.target.value)
                      }
                      placeholder="e.g., Chapter 4: Data Structures"
                      className={FORM_INPUT_CLASS}
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div>
                      <label className={FORM_LABEL_CLASS}>Day</label>
                      <select
                        value={activeSessionDayIndex}
                        onChange={(event) =>
                          setNewSessionDayIndex(Number(event.target.value))
                        }
                        className={FORM_INPUT_CLASS}
                      >
                        {WEEKDAYS.map((day, index) => (
                          <option key={day} value={index}>
                            {day}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className={FORM_LABEL_CLASS}>Start time</label>
                      <input
                        type="time"
                        required
                        value={newSessionTime}
                        onChange={(event) =>
                          setNewSessionTime(event.target.value)
                        }
                        className={FORM_INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={FORM_LABEL_CLASS}>Duration</label>
                      <select
                        value={newSessionDuration}
                        onChange={(event) =>
                          setNewSessionDuration(Number(event.target.value))
                        }
                        className={FORM_INPUT_CLASS}
                      >
                        <option value={30}>30 minutes</option>
                        <option value={60}>1 hour</option>
                        <option value={90}>1 hour 30 minutes</option>
                        <option value={120}>2 hours</option>
                      </select>
                    </div>
                  </div>
                </>
              ) : (
                <div>
                  <label className={FORM_LABEL_CLASS}>
                    {activeModal === "goal" ? "Target Date" : "Subject"}
                  </label>
                  <input
                    type="text"
                    value={newSubtitle}
                    onChange={(event) => setNewSubtitle(event.target.value)}
                    placeholder={
                      activeModal === "goal"
                        ? "e.g., Jan 15, 2026"
                        : "e.g., Computer Science"
                    }
                    className={FORM_INPUT_CLASS}
                  />
                </div>
              )}

              {activeModal === "task" && (
                <div>
                  <label className={FORM_LABEL_CLASS}>Priority</label>
                  <select
                    value={newPriority}
                    onChange={(e) => setNewPriority(e.target.value as Priority)}
                    className={FORM_INPUT_CLASS}
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-(--text-secondary) hover:bg-(--page-bg)"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-(--accent-color) text-white hover:brightness-90"
                >
                  Save Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
