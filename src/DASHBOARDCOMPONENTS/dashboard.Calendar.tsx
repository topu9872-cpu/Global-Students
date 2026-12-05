"use client";

import { useEffect, useState } from "react";
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import MonthCalendar from "@/COMPONENTS/Shere/MonthCalendar";

const DashboardCalendar = () => {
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

  const weekAnchor = selectedDate;
  const daysSinceMonday = (weekAnchor.getDay() + 6) % 7;
  const weekStart = new Date(
    weekAnchor.getFullYear(),
    weekAnchor.getMonth(),
    weekAnchor.getDate() - daysSinceMonday,
  );
  const weekDays = Array.from(
    { length: 21 },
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
        <div className="bg-(--card-bg) h-full min-h-52 rounded-2xl p-4 border border-(--border-color) shadow-2xs flex flex-col justify-between">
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
            <span className="text-(length:--font-size-11) font-semibold text-(--text-secondary)">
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

        <div
          aria-hidden="true"
          className="grid grid-cols-7 gap-1 text-center text-(length:--font-size-10) font-medium text-(--text-secondary)"
        >
          {weekDays.slice(0, 7).map((date) => (
            <span key={`weekday-${date.getDay()}`}>
              {date.toLocaleDateString("en-US", { weekday: "short" })}
            </span>
          ))}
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
      <MonthCalendar
        isOpen={isCalendarOpen}
        onClose={() => setIsCalendarOpen(false)}
        selectedDate={selectedDate}
        onSelectedDateChange={setSelectedDate}
      />
    </>
  );
};

export default DashboardCalendar;
