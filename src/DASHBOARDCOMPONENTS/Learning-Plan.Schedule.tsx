import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Play,
  Zap,
} from 'lucide-react';
import type {
  CalendarSession,
  CardColor,
} from './Dashboard_Types.ts/Plan';
import { TIME_SLOTS } from './Learning-Plan.CircularProgress';
import {
  getScheduledTasksForDate,
  type ScheduleOccurrence,
} from './Learning-Plan.ScheduleStore';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const getMonday = (date: Date) => {
  const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  return monday;
};

const addDays = (date: Date, amount: number) => {
  const result = new Date(date);
  result.setDate(result.getDate() + amount);
  return result;
};

const formatWeekRange = (start: Date) => {
  const end = addDays(start, 6);
  const formatDate = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
  });

  if (start.getFullYear() === end.getFullYear()) {
    return `${formatDate.format(start)} – ${formatDate.format(end)}, ${end.getFullYear()}`;
  }

  return `${formatDate.format(start)}, ${start.getFullYear()} – ${formatDate.format(end)}, ${end.getFullYear()}`;
};

type LearningPlanScheduleProps = {
  calendarSessions: CalendarSession[];
  occurrences: Record<string, ScheduleOccurrence>;
  currentDate: Date | null;
  showAllTodaySchedule: boolean;
  onToggleTodaySchedule: () => void;
};

const SESSION_STYLES: Record<
  CardColor,
  { background: string; border: string; text: string; muted: string; dot: string }
> = {
  blue: {
    background: 'var(--learning-plan-session-blue-background)',
    border: 'var(--learning-plan-session-blue-border)',
    text: 'var(--learning-plan-session-blue-text)',
    muted: 'var(--learning-plan-session-blue-muted)',
    dot: 'var(--learning-plan-session-blue-dot)',
  },
  green: {
    background: 'var(--learning-plan-session-green-background)',
    border: 'var(--learning-plan-session-green-border)',
    text: 'var(--learning-plan-session-green-text)',
    muted: 'var(--learning-plan-session-green-muted)',
    dot: 'var(--learning-plan-session-green-dot)',
  },
  purple: {
    background: 'var(--learning-plan-session-purple-background)',
    border: 'var(--learning-plan-session-purple-border)',
    text: 'var(--learning-plan-session-purple-text)',
    muted: 'var(--learning-plan-session-purple-muted)',
    dot: 'var(--learning-plan-session-purple-dot)',
  },
  orange: {
    background: 'var(--learning-plan-session-orange-background)',
    border: 'var(--learning-plan-session-orange-border)',
    text: 'var(--learning-plan-session-orange-text)',
    muted: 'var(--learning-plan-session-orange-muted)',
    dot: 'var(--learning-plan-session-orange-dot)',
  },
};

export default function LearningPlanSchedule({
  calendarSessions,
  occurrences,
  currentDate,
  showAllTodaySchedule,
  onToggleTodaySchedule,
}: LearningPlanScheduleProps) {
  const [weekOffset, setWeekOffset] = useState(0);
  const [selectedDayIndex, setSelectedDayIndex] = useState<number | null>(null);
  const today = currentDate;
  const currentWeekStart = today ? getMonday(today) : null;
  const weekStart = currentWeekStart
    ? addDays(currentWeekStart, weekOffset * 7)
    : null;
  const activeDayIndex =
    selectedDayIndex ??
    (today && weekOffset === 0 ? (today.getDay() + 6) % 7 : null);
  const weekDays = WEEKDAYS.map((day, index) => {
    const date = weekStart ? addDays(weekStart, index) : null;
    return {
      day,
      dateLabel: date
        ? new Intl.DateTimeFormat('en-US', {
            month: 'short',
            day: 'numeric',
          }).format(date)
        : '—',
      isToday: date?.toDateString() === today?.toDateString(),
      isSelected: index === activeDayIndex,
      value: date,
    };
  });
  const weeklySchedule = today
    ? Array.from({ length: 7 }, (_, offset) => {
        const date = addDays(today, offset);
        const scheduleTime = new Date(date);
        scheduleTime.setHours(today.getHours(), today.getMinutes());

        return getScheduledTasksForDate(
          calendarSessions,
          occurrences,
          date,
          scheduleTime,
        ).map((task) => ({
          ...task,
          dayLabel: date.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
          }),
        }));
      }).flat()
    : [];
  const visibleTodaySchedule = showAllTodaySchedule
    ? weeklySchedule
    : weeklySchedule.slice(0, 3);

  return (
        <section className="grid grid-cols-1 lg:grid-cols-12 items-start gap-6">
          {/* Weekly Study Calendar */}
          <div
            id="weekly-study-calendar"
            className="scroll-mt-6 lg:col-span-8 bg-(--card-bg) rounded-2xl p-6 shadow-[0_2px_10px_rgba(20,35,75,0.03)] border border-(--border-color) flex flex-col"
          >
            {/* Calendar Top Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-(--border-color)">
              <div className="flex items-center gap-2.5">
                <Calendar className="w-5 h-5 text-(--text-primary)" />
                <h3 className="text-lg font-extrabold text-(--text-primary)">
                  Weekly Study Calendar
                </h3>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-xs font-bold text-(--text-primary)">
                  <button
                    type="button"
                    aria-label="Previous week"
                    onClick={() => setWeekOffset((offset) => offset - 1)}
                    className="p-1.5 rounded-lg hover:bg-(--page-bg) text-(--text-secondary)"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="px-2">
                    {weekStart ? formatWeekRange(weekStart) : 'Loading dates…'}
                  </span>
                  <button
                    type="button"
                    aria-label="Next week"
                    onClick={() => setWeekOffset((offset) => offset + 1)}
                    className="p-1.5 rounded-lg hover:bg-(--page-bg) text-(--text-secondary)"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                <span className="px-3.5 py-1.5 rounded-lg bg-(--accent-soft) text-(--accent-color) text-xs font-bold">
                  {weekOffset === 0 ? 'This Week' : 'Selected Week'}
                </span>
              </div>
            </div>

            {/* Calendar Grid */}
            <div className="overflow-x-auto mt-4">
              <div className="min-w-170">
                {/* Header Row: Time + 7 Days */}
                <div className="grid grid-cols-8 items-center text-center pb-3">
                  <div className="text-xs font-bold text-(--text-secondary)">Time</div>
                  {weekDays.map((d, index) => (
                    <button
                      key={d.day}
                      type="button"
                      aria-label={
                        d.value
                          ? d.value.toLocaleDateString('en-US', {
                              weekday: 'long',
                              month: 'long',
                              day: 'numeric',
                              year: 'numeric',
                            })
                          : d.day
                      }
                      aria-pressed={d.isSelected}
                      onClick={() => setSelectedDayIndex(index)}
                      className={`mx-1 rounded-xl py-2 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-color) ${
                        d.isSelected
                          ? 'bg-(--accent-color) text-white shadow-sm'
                          : d.isToday
                            ? 'bg-(--accent-soft) text-(--accent-color)'
                            : 'text-(--text-primary) hover:bg-(--page-bg)'
                      }`}
                    >
                      <div className="text-xs font-bold">{d.day}</div>
                      <div
                        className={`text-[length:var(--font-size-11)] ${
                          d.isSelected
                            ? 'text-white/80'
                            : 'text-(--text-secondary)'
                        }`}
                      >
                        {d.dateLabel}
                      </div>
                    </button>
                  ))}
                </div>

                {/* Time Rows */}
                <div className="border-t border-(--border-color)">
                  {TIME_SLOTS.map((slotLabel, rowIdx) => (
                    <div
                      key={slotLabel}
                      className="grid grid-cols-8 border-b border-(--border-color) min-h-19"
                    >
                      {/* Time Column */}
                      <div className="flex items-center justify-center text-xs font-semibold text-(--text-secondary) border-r border-(--border-color)">
                        {slotLabel}
                      </div>

                      {/* 7 Day Cells */}
                      {weekDays.map((d, colIdx) => {
                        const session = calendarSessions.find(
                          (s) =>
                            s.dayIndex === colIdx &&
                            s.startSlotIndex === rowIdx
                        );

                        return (
                          <div
                            key={`${d.day}-${slotLabel}`}
                            className={`p-1.5 border-r last:border-r-0 border-(--border-color) relative ${
                              d.isSelected
                                ? 'bg-(--accent-soft)'
                                : d.isToday
                                  ? 'bg-(--page-bg)'
                                  : ''
                            }`}
                          >
                            {session && (
                              <div
                                className="h-full min-h-15 rounded-lg border px-2 py-2.5 flex flex-col justify-center"
                                style={{
                                  backgroundColor: SESSION_STYLES[session.color].background,
                                  borderColor: SESSION_STYLES[session.color].border,
                                }}
                              >
                                <p
                                  className="flex items-center gap-1.5 text-[length:var(--font-size-10)] font-semibold leading-tight"
                                  style={{ color: SESSION_STYLES[session.color].text }}
                                >
                                  
                                  {session.title}
                                </p>
                                <p
                                  className="mt-0.5 text-[length:var(--font-size-9)] font-medium"
                                  style={{ color: SESSION_STYLES[session.color].muted }}
                                >
                                  {session.timeRange}
                                </p>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 bg-(--card-bg) rounded-2xl p-6 shadow-[0_2px_10px_rgba(20,35,75,0.03)] border border-(--border-color) flex flex-col justify-between">
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-5 border-b border-(--border-color)">
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-[#E5A93B] fill-[#E5A93B]" />
                  <h3 className="text-lg font-extrabold text-(--text-primary)">
                    Today&apos;s Schedule
                  </h3>
                </div>
                <button
                  type="button"
                  aria-expanded={showAllTodaySchedule}
                  onClick={onToggleTodaySchedule}
                  className="flex items-center gap-1 text-xs font-bold text-(--accent-color) hover:underline"
                >
                  {showAllTodaySchedule ? 'Show Less' : 'View All'}
                  <ArrowRight
                    className={`h-3.5 w-3.5 transition-transform ${
                      showAllTodaySchedule ? 'rotate-90' : ''
                    }`}
                  />
                </button>
              </div>

              {/* Timeline List */}
              <div
                className={`mt-6 space-y-6 relative ${
                  showAllTodaySchedule
                    ? 'max-h-114 overflow-y-auto pr-2'
                    : ''
                }`}
              >
                {visibleTodaySchedule.length === 0 && (
                  <p className="text-sm text-(--text-secondary)">
                    No study sessions scheduled for today.
                  </p>
                )}
                {visibleTodaySchedule.map((item, idx) => {
                  const isLast = idx === visibleTodaySchedule.length - 1;
                  return (
                    <div key={item.session.id} className="flex gap-3.5 relative">
                      {/* Vertical Timeline Line & Dot */}
                      <div className="flex flex-col items-center">
                        <span
                          className="w-3 h-3 rounded-full border-2 bg-(--card-bg) z-10 mt-1"
                          style={{
                            borderColor: SESSION_STYLES[item.session.color].dot,
                          }}
                        />
                        {!isLast && (
                          <span
                            className="w-px flex-1 my-1"
                            style={{
                              backgroundColor: SESSION_STYLES[item.session.color].dot,
                            }}
                          />
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 pb-1">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-xs font-semibold text-(--text-secondary)">
                              {item.dayLabel
                                ? `${item.dayLabel} · ${item.timeRange}`
                                : item.timeRange}
                            </p>
                            <h4 className="text-sm font-extrabold text-(--text-primary) mt-0.5">
                              {item.session.title}
                            </h4>
                            <p className="text-xs text-(--text-secondary) mt-0.5">
                              {item.session.topic || 'Topic not specified'}
                            </p>
                          </div>

                          <span
                            className={`shrink-0 rounded-md px-2 py-1 text-[length:var(--font-size-10)] font-semibold ${
                              item.status === 'completed'
                                ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                                : item.status === 'in-progress'
                                  ? 'bg-(--accent-soft) text-(--accent-color)'
                                  : item.status === 'missed'
                                    ? 'bg-rose-500/10 text-rose-700 dark:text-rose-300'
                                    : 'bg-(--page-bg) text-(--text-secondary)'
                            }`}
                          >
                            {item.status === 'in-progress'
                              ? 'In Progress'
                              : item.status.charAt(0).toUpperCase() +
                                item.status.slice(1)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Start Learning Button */}
            <Link
              href="/todays-schedule"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-(--accent-color) py-3 text-sm font-bold text-white shadow-sm transition hover:brightness-90"
            >
              <Play className="w-4 h-4 fill-white" />
              Start Learning
            </Link>
          </div>
        </section>
  );
}
