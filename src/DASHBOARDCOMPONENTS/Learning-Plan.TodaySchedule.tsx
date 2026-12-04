'use client';

import { useMemo, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import {
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  Play,
  RotateCcw,
  Target,
} from 'lucide-react';
import OneByOneBack from '@/COMPONENTS/Shere/One_by_one_back';
import FocusTimer from './FocusTimer.Component';
import type { SessionStatus } from './Dashboard_Types.ts/Plan';
import {
  formatDuration,
  formatTimeRange,
  getScheduledTasksForDate,
  useCurrentDate,
  useLearningSchedule,
  type ScheduledTask,
} from './Learning-Plan.ScheduleStore';
import { useFocusTimer } from './FocusTimer.Store';

const STATUS_STYLES: Record<SessionStatus, string> = {
  upcoming: 'bg-(--accent-soft) text-(--accent-color)',
  'in-progress': 'bg-sky-500/10 text-sky-700 dark:text-sky-300',
  completed: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  missed: 'bg-rose-500/10 text-rose-700 dark:text-rose-300',
};

const STATUS_LABELS: Record<SessionStatus, string> = {
  upcoming: 'Upcoming',
  'in-progress': 'In Progress',
  completed: 'Completed',
  missed: 'Missed',
};

const formatTimeInput = (minutes: number) => {
  const normalized = ((minutes % 1440) + 1440) % 1440;
  return `${String(Math.floor(normalized / 60)).padStart(2, '0')}:${String(
    normalized % 60,
  ).padStart(2, '0')}`;
};

const getNextAvailableStart = (task: ScheduledTask, currentDate: Date) => {
  const currentMinutes = currentDate.getHours() * 60 + currentDate.getMinutes();
  return Math.max(task.startMinutes, currentMinutes + 30);
};

const TodaySchedulePage = () => {
  const router = useRouter();
  const currentDate = useCurrentDate();
  const {
    calendarSessions,
    occurrences,
    ready,
    updateOccurrence,
  } = useLearningSchedule();
  const { stopForTask } = useFocusTimer();
  const [reschedulingTaskId, setReschedulingTaskId] = useState<string | null>(
    null,
  );
  const [rescheduleTime, setRescheduleTime] = useState('');

  const todayTasks = useMemo(
    () =>
      currentDate
        ? getScheduledTasksForDate(calendarSessions, occurrences, currentDate)
        : [],
    [calendarSessions, currentDate, occurrences],
  );
  const completedCount = todayTasks.filter(
    (task) => task.status === 'completed',
  ).length;
  const remainingCount = todayTasks.length - completedCount;
  const completionPercent = todayTasks.length
    ? Math.round((completedCount / todayTasks.length) * 100)
    : 0;
  const nextTask = todayTasks.find(
    (task) => task.status === 'in-progress' || task.status === 'upcoming',
  );

  const startTask = (task: ScheduledTask) => {
    if (task.status === 'upcoming') {
      updateOccurrence(task.session.id, task.dateKey, {
        status: 'in-progress',
      });
    }
    router.push(`/my-classes/${encodeURIComponent(task.session.id)}`);
  };

  const markCompleted = (task: ScheduledTask) => {
    updateOccurrence(task.session.id, task.dateKey, { status: 'completed' });
    stopForTask(task.session.id);
  };

  const openRescheduler = (task: ScheduledTask) => {
    setReschedulingTaskId(task.session.id);
    setRescheduleTime(
      formatTimeInput(
        currentDate ? getNextAvailableStart(task, currentDate) : task.startMinutes,
      ),
    );
  };

  const saveReschedule = (
    event: FormEvent<HTMLFormElement>,
    task: ScheduledTask,
  ) => {
    event.preventDefault();
    const [hour, minute] = rescheduleTime.split(':').map(Number);
    const startMinutes = hour * 60 + minute;
    updateOccurrence(task.session.id, task.dateKey, {
      status: 'upcoming',
      timeRange: formatTimeRange(startMinutes, task.durationMinutes),
    });
    setReschedulingTaskId(null);
  };

  return (
    <main className="min-h-screen bg-(--page-bg) px-4 py-6 text-(--text-primary) sm:px-6 lg:py-10">
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <header className="flex flex-wrap items-center gap-4">
          <OneByOneBack />
          <div className="min-w-0">
            <p className="text-sm font-medium text-(--text-secondary)">
              {currentDate
                ? currentDate.toLocaleDateString('en-US', {
                    weekday: 'long',
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })
                : 'Loading today’s date…'}
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-(--text-primary) sm:text-3xl">
              Today&apos;s Schedule
            </h1>
          </div>
        </header>

        <section
          aria-label="Daily progress"
          className="grid grid-cols-1 gap-3 min-[560px]:grid-cols-3"
        >
          <div className="rounded-2xl border border-(--border-color) bg-(--card-bg) p-4 sm:p-5">
            <div className="flex items-center gap-3">
              <CalendarDays className="h-5 w-5 text-(--accent-color)" />
              <p className="text-sm font-medium text-(--text-secondary)">
                Scheduled tasks
              </p>
            </div>
            <p className="mt-2 text-2xl font-bold sm:text-3xl">
              {ready ? todayTasks.length : '—'}
            </p>
          </div>
          <div className="rounded-2xl border border-(--border-color) bg-(--card-bg) p-4 sm:p-5">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              <p className="text-sm font-medium text-(--text-secondary)">
                Completed
              </p>
            </div>
            <p className="mt-2 text-2xl font-bold sm:text-3xl">
              {ready ? completedCount : '—'}
            </p>
          </div>
          <div className="rounded-2xl border border-(--border-color) bg-(--card-bg) p-4 sm:p-5">
            <div className="flex items-center gap-3">
              <Target className="h-5 w-5 text-(--accent-color)" />
              <p className="text-sm font-medium text-(--text-secondary)">
                Remaining
              </p>
            </div>
            <p className="mt-2 text-2xl font-bold sm:text-3xl">
              {ready ? remainingCount : '—'}
            </p>
          </div>
        </section>

        <div className="grid items-start gap-5 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)]">
          <aside className="order-1 rounded-2xl border border-(--border-color) bg-(--card-bg) p-4 sm:p-5 md:order-2">
            <FocusTimer
              variant="compact"
              embedded
              taskContext={
                nextTask
                  ? {
                      taskId: nextTask.session.id,
                      subject: nextTask.session.title,
                      topic: nextTask.session.topic,
                    }
                  : undefined
              }
            />
          </aside>

        <section
          aria-label="Today's learning tasks"
          className="order-2 min-w-0 space-y-4 lg:order-1"
        >
          {!ready || !currentDate ? (
            <div
              className="rounded-2xl border border-(--border-color) bg-(--card-bg) p-6 text-sm text-(--text-secondary)"
              role="status"
            >
              Loading your schedule…
            </div>
          ) : todayTasks.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-(--border-color) bg-(--card-bg) px-6 py-12 text-center">
              <CalendarDays className="mx-auto h-8 w-8 text-(--text-secondary)" />
              <h3 className="mt-4 text-lg font-semibold">
                No sessions scheduled today
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-(--text-secondary)">
                Add a session to today in your Weekly Study Calendar and it will
                appear here automatically.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {todayTasks.map((task) => {
                const isNext = nextTask?.session.id === task.session.id;
                const isRescheduling = reschedulingTaskId === task.session.id;

                return (
                  <article
                    key={`${task.dateKey}-${task.session.id}`}
                    className={`rounded-2xl border bg-(--card-bg) p-5 transition-colors sm:p-6 ${
                      isNext
                        ? 'border-(--accent-color)'
                        : 'border-(--border-color)'
                    }`}
                  >
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg font-bold">
                            {task.session.title}
                          </h3>
                          {isNext && (
                            <span className="rounded-full bg-(--accent-soft) px-2.5 py-1 text-xs font-semibold text-(--accent-color)">
                              Next up
                            </span>
                          )}
                          <span
                            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLES[task.status]}`}
                          >
                            {STATUS_LABELS[task.status]}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-(--text-secondary)">
                          {task.session.topic || 'Topic not specified'}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-(--text-secondary)">
                          <span className="inline-flex items-center gap-2">
                            <Clock3 className="h-4 w-4" />
                            {task.timeRange}
                          </span>
                          <span>
                            Estimated duration:{' '}
                            {formatDuration(task.durationMinutes)}
                          </span>
                        </div>
                      </div>

                      <div className="shrink-0">
                        {task.status === 'upcoming' ||
                        task.status === 'in-progress' ? (
                          <button
                            type="button"
                            onClick={() => startTask(task)}
                            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-(--accent-color) px-4 py-2 text-sm font-semibold text-white transition hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-color) focus-visible:ring-offset-2"
                          >
                            <Play className="h-4 w-4" />
                            {task.status === 'upcoming'
                              ? 'Start Learning'
                              : 'Continue Learning'}
                          </button>
                        ) : task.status === 'completed' ? (
                          <button
                            type="button"
                            disabled
                            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-(--border-color) px-4 py-2 text-sm font-semibold text-(--text-secondary)"
                          >
                            <Check className="h-4 w-4" />
                            Show Completed
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => openRescheduler(task)}
                            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-(--border-color) px-4 py-2 text-sm font-semibold text-(--text-primary) transition hover:bg-(--accent-soft) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-color) focus-visible:ring-offset-2"
                          >
                            <RotateCcw className="h-4 w-4" />
                            Reschedule
                          </button>
                        )}
                      </div>
                    </div>

                    {task.session.title.trim().toLowerCase() ===
                      'data structures' && (
                      <section
                        aria-label="Daily completion"
                        className="mt-5 border-t border-(--border-color) pt-4"
                      >
                        <div className="flex items-center justify-between gap-4">
                          <div>
                            <h4 className="text-sm font-bold">
                              Daily completion
                            </h4>
                            <p className="mt-1 text-sm text-(--text-secondary)">
                              {ready
                                ? `${completedCount} of ${todayTasks.length} tasks completed`
                                : 'Loading your schedule'}
                            </p>
                          </div>
                          <span className="text-lg font-bold text-(--accent-color)">
                            {ready ? `${completionPercent}%` : '—'}
                          </span>
                        </div>
                        <div
                          className="mt-3 h-2 overflow-hidden rounded-full bg-(--page-bg)"
                          role="progressbar"
                          aria-label="Daily completion"
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-valuenow={completionPercent}
                        >
                          <div
                            className="h-full rounded-full bg-(--accent-color) transition-[width] duration-500"
                            style={{ width: `${completionPercent}%` }}
                          />
                        </div>
                      </section>
                    )}

                    {isRescheduling && (
                      <form
                        onSubmit={(event) => saveReschedule(event, task)}
                        className="mt-5 flex flex-col gap-3 border-t border-(--border-color) pt-4 sm:flex-row sm:items-end"
                      >
                        <div>
                          <label
                            htmlFor={`reschedule-${task.session.id}`}
                            className="mb-1 block text-xs font-semibold text-(--text-secondary)"
                          >
                            New start time today
                          </label>
                          <input
                            id={`reschedule-${task.session.id}`}
                            type="time"
                            required
                            value={rescheduleTime}
                            onChange={(event) =>
                              setRescheduleTime(event.target.value)
                            }
                            className="min-h-10 rounded-lg border border-(--border-color) bg-(--card-bg) px-3 text-sm text-(--text-primary)"
                          />
                        </div>
                        <button
                          type="submit"
                          className="min-h-10 rounded-lg bg-(--accent-color) px-4 text-sm font-semibold text-white hover:brightness-95"
                        >
                          Save new time
                        </button>
                        <button
                          type="button"
                          onClick={() => setReschedulingTaskId(null)}
                          className="min-h-10 rounded-lg px-4 text-sm font-semibold text-(--text-secondary) hover:bg-(--page-bg)"
                        >
                          Cancel
                        </button>
                      </form>
                    )}

                    {task.status === 'in-progress' && (
                      <div className="mt-4 flex justify-end">
                        <button
                          type="button"
                          onClick={() => markCompleted(task)}
                          className="text-sm font-semibold text-(--accent-color) hover:underline"
                        >
                          Mark as completed
                        </button>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>
        </div>
      </div>
    </main>
  );
};

export default TodaySchedulePage;
