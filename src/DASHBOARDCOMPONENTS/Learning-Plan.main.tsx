'use client';

import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  Target,
  Trophy,
  Plus,
  X,
} from 'lucide-react';
import type { CalendarSession, LearningGoal, Priority, TaskItem, TodaySession } from './Dashboard_Types.ts/Plan';
import { INITIAL_CALENDAR_SESSIONS, INITIAL_GOALS, INITIAL_TASKS, INITIAL_TODAY_SCHEDULE } from './Learning-Plan.CircularProgress';
import LearningPlanSchedule from './Learning-Plan.Schedule';
import LearningPlanGoalsTasks from './Learning-Plan.GoalsTasks';
import MonthCalendar from '@/COMPONENTS/Shere/MonthCalendar';


export default function LearningPlannerPage({
  backButton,
}: {
  backButton: React.ReactNode;
}) {
  const [calendarSessions, setCalendarSessions] = useState<CalendarSession[]>(
    INITIAL_CALENDAR_SESSIONS
  );
  const [todaySchedule, setTodaySchedule] = useState<TodaySession[]>(
    INITIAL_TODAY_SCHEDULE
  );
  const [goals, setGoals] = useState<LearningGoal[]>(INITIAL_GOALS);
  const [tasks, setTasks] = useState<TaskItem[]>(INITIAL_TASKS);
  const [isStudying, setIsStudying] = useState(false);
  const [isFullCalendarOpen, setIsFullCalendarOpen] = useState(false);

  // Simple Modal State for Quick Actions
  const [activeModal, setActiveModal] = useState<
    'session' | 'goal' | 'task' | null
  >(null);
  const [newTitle, setNewTitle] = useState('');
  const [newSubtitle, setNewSubtitle] = useState('');
  const [newPriority, setNewPriority] = useState<Priority>('Medium');

  // Toggle task completion
  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Toggle today's session status
  const cycleSessionStatus = (id: string) => {
    setTodaySchedule((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextStatus =
          item.status === 'upcoming'
            ? 'in-progress'
            : item.status === 'in-progress'
            ? 'completed'
            : 'upcoming';
        return { ...item, status: nextStatus };
      })
    );
  };

  // Handle Quick Action Form Submission
  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    if (activeModal === 'session') {
      const created: TodaySession = {
        id: `tod-${Date.now()}`,
        time: newSubtitle || '6:00 - 7:00 PM',
        subject: newTitle,
        topic: 'Self-Paced Study',
        status: 'upcoming',
        dotColor: '#4A77B5',
      };
      setTodaySchedule((prev) => [...prev, created]);
    } else if (activeModal === 'goal') {
      const created: LearningGoal = {
        id: `goal-${Date.now()}`,
        title: newTitle,
        targetDate: newSubtitle || 'Dec 31, 2025',
        progress: 25,
        color: '#4B8B6F',
        trackColor: '#E4EFEA',
      };
      setGoals((prev) => [...prev, created]);
    } else if (activeModal === 'task') {
      const created: TaskItem = {
        id: `task-${Date.now()}`,
        title: newTitle,
        subject: newSubtitle || 'General Study',
        dueDate: 'Nov 22, 2025',
        priority: newPriority,
        completed: false,
      };
      setTasks((prev) => [...prev, created]);
    }

    setNewTitle('');
    setNewSubtitle('');
    setActiveModal(null);
  };

  const remainingDeadlines = tasks.filter((t) => !t.completed).length;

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
            <button
              type="button"
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-(--accent-color) px-3 text-xs font-semibold text-white shadow-sm transition hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-color) focus-visible:ring-offset-2 sm:px-4 sm:text-sm"
            >
              <Plus className="h-4 w-4" />
              Create New Plan
            </button>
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

        {/* TOP 4 KPI STAT CARDS */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Today's Sessions */}
          <div className="bg-(--card-bg) rounded-2xl p-5 shadow-[0_2px_10px_rgba(20,35,75,0.03)] border border-(--border-color) flex items-center justify-between hover:border-(--accent-color) transition">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#EFE9FB] flex items-center justify-center text-[#7854C7]">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-semibold text-(--text-secondary)">
                  Today&apos;s Sessions
                </p>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-2xl font-extrabold text-(--text-primary)">
                    {String(todaySchedule.length).padStart(2, '0')}
                  </span>
                  <span className="text-xs text-(--text-secondary)">scheduled</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Weekly Learning */}
          <div className="bg-(--card-bg) rounded-2xl p-5 shadow-[0_2px_10px_rgba(20,35,75,0.03)] border border-(--border-color) flex items-center justify-between hover:border-(--accent-color) transition">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#E5F3EC] flex items-center justify-center text-[#3D8B68]">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-semibold text-(--text-secondary)">
                  Weekly Learning
                </p>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-2xl font-extrabold text-(--text-primary)">
                    12h 30m
                  </span>
                  <span className="text-xs font-bold text-[#3D8B68]">
                    ↑ +20%
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Active Goals */}
          <div className="bg-(--card-bg) rounded-2xl p-5 shadow-[0_2px_10px_rgba(20,35,75,0.03)] border border-(--border-color) flex items-center justify-between hover:border-(--accent-color) transition">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#FCE9E6] flex items-center justify-center text-[#D45B47]">
                <Target className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-semibold text-(--text-secondary)">
                  Active Goals
                </p>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-2xl font-extrabold text-(--text-primary)">
                    {String(goals.length + 1).padStart(2, '0')}
                  </span>
                  <span className="text-xs text-(--text-secondary)">goals</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 4: Upcoming Deadlines */}
          <div className="bg-(--card-bg) rounded-2xl p-5 shadow-[0_2px_10px_rgba(20,35,75,0.03)] border border-(--border-color) flex items-center justify-between hover:border-(--accent-color) transition">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#FDF1E4] flex items-center justify-center text-[#D6893E]">
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-semibold text-(--text-secondary)">
                  Upcoming Deadlines
                </p>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-2xl font-extrabold text-(--text-primary)">
                    {String(remainingDeadlines).padStart(2, '0')}
                  </span>
                  <span className="text-xs text-(--text-secondary)">remaining</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <LearningPlanSchedule
          calendarSessions={calendarSessions}
          todaySchedule={todaySchedule}
          isStudying={isStudying}
          onCycleSessionStatus={cycleSessionStatus}
          onToggleStudying={() => setIsStudying((studying) => !studying)}
        />

        <LearningPlanGoalsTasks
          goals={goals}
          tasks={tasks}
          onToggleTask={toggleTask}
          onOpenModal={setActiveModal}
          onManageCalendar={() => setCalendarSessions((sessions) => [...sessions])}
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
                {activeModal === 'session' && 'Create Study Session'}
                {activeModal === 'goal' && 'Add Learning Goal'}
                {activeModal === 'task' && 'Schedule Assignment'}
              </h4>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="text-(--text-secondary) hover:text-(--text-primary)"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleModalSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-bold text-(--text-secondary) mb-1">
                  Title
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder={
                    activeModal === 'session'
                      ? 'e.g., Data Structures'
                      : activeModal === 'goal'
                      ? 'e.g., Master TypeScript'
                      : 'e.g., Complete Lab Report'
                  }
                  className="w-full rounded-xl border border-(--border-color) bg-(--card-bg) px-3.5 py-2 text-sm text-(--text-primary) focus:border-(--accent-color) focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-(--text-secondary) mb-1">
                  {activeModal === 'session'
                    ? 'Time Slot'
                    : activeModal === 'goal'
                    ? 'Target Date'
                    : 'Subject'}
                </label>
                <input
                  type="text"
                  value={newSubtitle}
                  onChange={(e) => setNewSubtitle(e.target.value)}
                  placeholder={
                    activeModal === 'session'
                      ? 'e.g., 6:00 - 7:30 PM'
                      : activeModal === 'goal'
                      ? 'e.g., Jan 15, 2026'
                      : 'e.g., Computer Science'
                  }
                  className="w-full rounded-xl border border-(--border-color) bg-(--card-bg) px-3.5 py-2 text-sm text-(--text-primary) focus:border-(--accent-color) focus:outline-none"
                />
              </div>

              {activeModal === 'task' && (
                <div>
                  <label className="block text-xs font-bold text-(--text-secondary) mb-1">
                    Priority
                  </label>
                  <select
                    value={newPriority}
                    onChange={(e) => setNewPriority(e.target.value as Priority)}
                    className="w-full rounded-xl border border-(--border-color) bg-(--card-bg) px-3.5 py-2 text-sm text-(--text-primary) focus:border-(--accent-color) focus:outline-none"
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
                  onClick={() => setActiveModal(null)}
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