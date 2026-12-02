"use client";

import { useEffect, useState } from "react";
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

export default function DashboardCalendar() {
  const [selectedDate, setSelectedDate] = useState(() => new Date(2026, 11, 3));
  const [today, setToday] = useState<Date | null>(null);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  useEffect(() => {
    const now = new Date();
    const currentDate = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
    );

    setSelectedDate(currentDate);
    setToday(currentDate);
  }, []);

  useEffect(() => {
    if (!isCalendarOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsCalendarOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCalendarOpen]);

  const weekAnchor = selectedDate;
  const weekStart = new Date(
    weekAnchor.getFullYear(),
    weekAnchor.getMonth(),
    weekAnchor.getDate() - 3,
  );
  const weekDays = Array.from(
    { length: 7 },
    (_, index) =>
      new Date(
        weekStart.getFullYear(),
        weekStart.getMonth(),
        weekStart.getDate() + index,
      ),
  );
  const compactMonthLabel = new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  }).format(weekAnchor);
  const visibleMonthLabel = new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  }).format(selectedDate);
  const monthYear = selectedDate.getFullYear();
  const month = selectedDate.getMonth();
  const leadingDays = new Date(monthYear, month, 1).getDay();
  const daysInMonth = new Date(monthYear, month + 1, 0).getDate();
  const calendarDays: Array<number | null> = [
    ...Array.from({ length: leadingDays }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ];

  const changeMonth = (amount: number) => {
    setSelectedDate((current) => {
      const targetMonth = new Date(
        current.getFullYear(),
        current.getMonth() + amount,
        1,
      );
      const lastDay = new Date(
        targetMonth.getFullYear(),
        targetMonth.getMonth() + 1,
        0,
      ).getDate();

      return new Date(
        targetMonth.getFullYear(),
        targetMonth.getMonth(),
        Math.min(current.getDate(), lastDay),
      );
    });
  };

  const changeWeek = (amount: number) => {
    setSelectedDate(
      (current) =>
        new Date(
          current.getFullYear(),
          current.getMonth(),
          current.getDate() + amount * 7,
        ),
    );
  };

  return (
    <>
      <div className="bg-(--card-bg) rounded-2xl p-4 border border-(--border-color) shadow-2xs flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <div className="flex min-w-0 items-center gap-2">
            <CalendarIcon className="w-4 h-4 text-(--accent-color)" />
            <h3 className="font-bold text-(--text-primary) text-sm">
              Calendar
            </h3>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Previous week"
              onClick={() => changeWeek(-1)}
              className="rounded-full p-1 text-(--text-secondary) hover:bg-(--accent-soft)"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <span className="text-[11px] font-semibold text-(--text-secondary)">
              {compactMonthLabel}
            </span>
            <button
              type="button"
              aria-label="Next week"
              onClick={() => changeWeek(1)}
              className="rounded-full p-1 text-(--text-secondary) hover:bg-(--accent-soft)"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center">
          {weekDays.map((date) => {
            const isSelected =
              selectedDate.toDateString() === date.toDateString();
            const isToday = today?.toDateString() === date.toDateString();

            return (
              <button
                key={`${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`}
                type="button"
                aria-label={date.toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
                aria-pressed={isSelected}
                onClick={() => setSelectedDate(date)}
                className="flex flex-col items-center rounded-xl py-1 transition-colors hover:bg-(--accent-soft)"
              >
                <span className="mb-1 text-[10px] font-medium text-(--text-secondary)">
                  {date.toLocaleDateString("en-US", { weekday: "short" })}
                </span>
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                    isSelected
                      ? "bg-(--accent-color) text-white"
                      : isToday
                        ? "text-(--accent-color) ring-1 ring-(--accent-color)"
                        : "text-(--text-primary)"
                  }`}
                >
                  {date.getDate()}
                </span>
                <span
                  className={`mt-1 h-1.5 w-1.5 rounded-full ${
                    isToday ? "bg-(--accent-color)" : "bg-transparent"
                  }`}
                />
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => setIsCalendarOpen(true)}
          className="mt-2 self-center text-xs font-semibold text-(--accent-color) hover:underline"
        >
          See full calendar
        </button>
      </div>

      {isCalendarOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setIsCalendarOpen(false);
            }
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="full-calendar-title"
            className="w-full max-w-md rounded-2xl border border-(--border-color) bg-(--card-bg) p-5 shadow-xl"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2
                id="full-calendar-title"
                className="font-bold text-(--text-primary)"
              >
                Calendar
              </h2>
              <button
                type="button"
                aria-label="Close calendar"
                onClick={() => setIsCalendarOpen(false)}
                className="rounded-full p-2 text-(--text-secondary) transition-colors hover:bg-(--accent-soft)"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mb-4 flex items-center justify-between">
              <button
                type="button"
                aria-label="Previous month"
                onClick={() => changeMonth(-1)}
                className="rounded-full border border-(--border-color) p-2 text-(--text-secondary) hover:bg-(--accent-soft)"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <p className="text-sm font-bold text-(--text-primary)">
                {visibleMonthLabel}
              </p>
              <button
                type="button"
                aria-label="Next month"
                onClick={() => changeMonth(1)}
                className="rounded-full border border-(--border-color) p-2 text-(--text-secondary) hover:bg-(--accent-soft)"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                (day) => (
                  <span
                    key={day}
                    className="py-2 text-xs font-medium text-(--text-secondary)"
                  >
                    {day}
                  </span>
                ),
              )}
              {calendarDays.map((day, index) => {
                if (day === null) {
                  return <span key={`empty-${index}`} aria-hidden="true" />;
                }

                const date = new Date(monthYear, month, day);
                const isSelected =
                  selectedDate.toDateString() === date.toDateString();
                const isToday = today?.toDateString() === date.toDateString();

                return (
                  <button
                    key={day}
                    type="button"
                    aria-label={date.toLocaleDateString("en-US", {
                      weekday: "long",
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                    aria-pressed={isSelected}
                    onClick={() => {
                      setSelectedDate(date);
                      setIsCalendarOpen(false);
                    }}
                    className={`mx-auto flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold transition-colors hover:bg-(--accent-soft) ${
                      isSelected
                        ? "bg-(--accent-color) text-white hover:bg-(--accent-color)"
                        : isToday
                          ? "text-(--accent-color) ring-1 ring-(--accent-color)"
                          : "text-(--text-primary)"
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </>
  );
}