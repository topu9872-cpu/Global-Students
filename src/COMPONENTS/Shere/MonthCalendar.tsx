"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

type MonthCalendarProps = {
  isOpen: boolean;
  onClose: () => void;
  selectedDate?: Date;
  onSelectedDateChange?: (date: Date) => void;
};

const getToday = () => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
};

const MonthCalendar = ({
  isOpen,
  onClose,
  selectedDate: controlledDate,
  onSelectedDateChange,
}: MonthCalendarProps) => {
  const [internalSelectedDate, setInternalSelectedDate] = useState(getToday);
  const selectedDate = controlledDate ?? internalSelectedDate;
  const today = getToday();
  const monthYear = selectedDate.getFullYear();
  const month = selectedDate.getMonth();
  const visibleMonthLabel = new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  }).format(selectedDate);
  const leadingDays = new Date(monthYear, month, 1).getDay();
  const daysInMonth = new Date(monthYear, month + 1, 0).getDate();
  const calendarDays: Array<number | null> = [
    ...Array.from({ length: leadingDays }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ];

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const updateSelectedDate = (date: Date) => {
    if (!controlledDate) setInternalSelectedDate(date);
    onSelectedDateChange?.(date);
  };

  const changeMonth = (amount: number) => {
    const targetMonth = new Date(
      selectedDate.getFullYear(),
      selectedDate.getMonth() + amount,
      1,
    );
    const lastDay = new Date(
      targetMonth.getFullYear(),
      targetMonth.getMonth() + 1,
      0,
    ).getDate();

    updateSelectedDate(
      new Date(
        targetMonth.getFullYear(),
        targetMonth.getMonth(),
        Math.min(selectedDate.getDate(), lastDay),
      ),
    );
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="full-calendar-title"
        className="w-full max-w-lg rounded-2xl border border-(--border-color) bg-(--card-bg) p-5 shadow-xl"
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
            onClick={onClose}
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
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <span
              key={day}
              className="py-2 text-xs font-medium text-(--text-secondary)"
            >
              {day}
            </span>
          ))}
          {calendarDays.map((day, index) => {
            if (day === null) {
              return <span key={`empty-${index}`} aria-hidden="true" />;
            }

            const date = new Date(monthYear, month, day);
            const isSelected =
              selectedDate.toDateString() === date.toDateString();
            const isToday = today.toDateString() === date.toDateString();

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
                  updateSelectedDate(date);
                  onClose();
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
  );
};

export default MonthCalendar;
