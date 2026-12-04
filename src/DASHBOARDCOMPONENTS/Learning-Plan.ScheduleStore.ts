'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { INITIAL_CALENDAR_SESSIONS } from './Learning-Plan.CircularProgress';
import type {
  CalendarSession,
  CardColor,
  SessionStatus,
} from './Dashboard_Types.ts/Plan';

export interface ScheduleOccurrence {
  status?: SessionStatus;
  timeRange?: string;
}

export interface ScheduledTask {
  session: CalendarSession;
  dateKey: string;
  timeRange: string;
  startMinutes: number;
  durationMinutes: number;
  status: SessionStatus;
}

interface LearningScheduleData {
  calendarSessions: CalendarSession[];
  occurrences: Record<string, ScheduleOccurrence>;
}

const STORAGE_KEY = 'global-students-learning-schedule-v1';
const VALID_COLORS: CardColor[] = ['blue', 'green', 'purple', 'orange'];
const VALID_STATUSES: SessionStatus[] = [
  'upcoming',
  'in-progress',
  'completed',
  'missed',
];

const DEFAULT_DATA: LearningScheduleData = {
  calendarSessions: INITIAL_CALENDAR_SESSIONS,
  occurrences: {},
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const isCalendarSession = (value: unknown): value is CalendarSession => {
  if (!isRecord(value)) return false;
  return (
    typeof value.id === 'string' &&
    typeof value.title === 'string' &&
    typeof value.timeRange === 'string' &&
    Number.isInteger(value.dayIndex) &&
    Number(value.dayIndex) >= 0 &&
    Number(value.dayIndex) <= 6 &&
    Number.isInteger(value.startSlotIndex) &&
    Number(value.startSlotIndex) >= 0 &&
    Number.isInteger(value.spanSlots) &&
    Number(value.spanSlots) > 0 &&
    VALID_COLORS.includes(value.color as CardColor) &&
    (value.topic === undefined || typeof value.topic === 'string') &&
    (value.courseId === undefined || typeof value.courseId === 'string')
  );
};

const readStoredData = (): LearningScheduleData => {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (raw === null) return DEFAULT_DATA;

  const parsed: unknown = JSON.parse(raw);
  if (!isRecord(parsed) || !Array.isArray(parsed.calendarSessions)) {
    throw new Error('Saved learning schedule data is invalid.');
  }
  if (!parsed.calendarSessions.every(isCalendarSession)) {
    throw new Error('Saved learning sessions are invalid.');
  }
  const savedSessions = parsed.calendarSessions.filter(isCalendarSession);

  const savedOccurrences = parsed.occurrences;
  if (!isRecord(savedOccurrences)) {
    throw new Error('Saved learning session statuses are invalid.');
  }

  const occurrences: Record<string, ScheduleOccurrence> = {};
  for (const [key, value] of Object.entries(savedOccurrences)) {
    if (!isRecord(value)) {
      throw new Error('Saved learning session status is invalid.');
    }

    const status = value.status;
    const timeRange = value.timeRange;
    if (
      (status !== undefined &&
        !VALID_STATUSES.includes(status as SessionStatus)) ||
      (timeRange !== undefined && typeof timeRange !== 'string')
    ) {
      throw new Error('Saved learning session status is invalid.');
    }

    occurrences[key] = {
      ...(status ? { status: status as SessionStatus } : {}),
      ...(timeRange ? { timeRange } : {}),
    };
  }

  return {
    calendarSessions: [
      ...savedSessions,
      ...INITIAL_CALENDAR_SESSIONS.filter(
        (session) => !savedSessions.some((saved) => saved.id === session.id),
      ),
    ],
    occurrences,
  };
};

const subscribeToHydration = () => () => {};
const getHydratedSnapshot = () => true;
const getServerHydrationSnapshot = () => false;

export const useCurrentDate = () =>
  useSyncExternalStore(
    subscribeToHydration,
    getHydratedSnapshot,
    getServerHydrationSnapshot,
  )
    ? new Date()
    : null;

export const getDateKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
    date.getDate(),
  ).padStart(2, '0')}`;

export const getOccurrenceKey = (sessionId: string, dateKey: string) =>
  `${dateKey}:${sessionId}`;

const parseClock = (hour: number, minute: number, period?: string) => {
  const normalizedHour = hour % 12;
  return normalizedHour * 60 + minute + (period === 'PM' ? 12 * 60 : 0);
};

export const parseSessionTimeRange = (timeRange: string) => {
  const match = timeRange.match(
    /^\s*(\d{1,2})(?::(\d{2}))?\s*(AM|PM)?\s*[-–]\s*(\d{1,2})(?::(\d{2}))?\s*(AM|PM)?\s*$/i,
  );
  if (!match) return null;

  const startHour = Number(match[1]);
  const startMinute = Number(match[2] ?? 0);
  const explicitStartPeriod = match[3]?.toUpperCase();
  const endHour = Number(match[4]);
  const endMinute = Number(match[5] ?? 0);
  const explicitEndPeriod = match[6]?.toUpperCase();
  if (
    startHour < 1 ||
    startHour > 12 ||
    endHour < 1 ||
    endHour > 12 ||
    startMinute > 59 ||
    endMinute > 59
  ) {
    return null;
  }

  const startPeriods = explicitStartPeriod
    ? [explicitStartPeriod]
    : explicitEndPeriod
      ? ['AM', 'PM']
      : ['AM'];
  const candidates = startPeriods.map((startPeriod) => {
    const startMinutes = parseClock(startHour, startMinute, startPeriod);
    const endMinutes = parseClock(
      endHour,
      endMinute,
      explicitEndPeriod ?? startPeriod,
    );
    const adjustedEnd = endMinutes <= startMinutes
      ? endMinutes + 24 * 60
      : endMinutes;
    return {
      startMinutes,
      durationMinutes: adjustedEnd - startMinutes,
    };
  });

  return candidates.reduce((shortest, candidate) =>
    candidate.durationMinutes < shortest.durationMinutes ? candidate : shortest,
  );
};

export const getScheduledTasksForDate = (
  sessions: CalendarSession[],
  occurrences: Record<string, ScheduleOccurrence>,
  date: Date,
  now: Date = date,
): ScheduledTask[] => {
  const dayIndex = (date.getDay() + 6) % 7;
  const dateKey = getDateKey(date);
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  return sessions
    .filter((session) => session.dayIndex === dayIndex)
    .map((session) => {
      const occurrence = occurrences[getOccurrenceKey(session.id, dateKey)];
      const timeRange = occurrence?.timeRange ?? session.timeRange;
      const parsedTime = parseSessionTimeRange(timeRange);
      const startMinutes =
        parsedTime?.startMinutes ?? 8 * 60 + session.startSlotIndex * 120;
      const durationMinutes =
        parsedTime?.durationMinutes ?? session.spanSlots * 120;
      const scheduledEnd = startMinutes + durationMinutes;
      const derivedStatus =
        scheduledEnd <= currentMinutes
          ? 'missed'
          : startMinutes <= currentMinutes
            ? 'in-progress'
            : 'upcoming';
      const status =
        occurrence?.status ?? derivedStatus;

      return {
        session,
        dateKey,
        timeRange,
        startMinutes,
        durationMinutes,
        status,
      };
    })
    .sort((first, second) => first.startMinutes - second.startMinutes);
};

export const formatTimeFromMinutes = (totalMinutes: number) => {
  const minutesInDay = 24 * 60;
  const normalized = ((totalMinutes % minutesInDay) + minutesInDay) % minutesInDay;
  const hour24 = Math.floor(normalized / 60);
  const minute = normalized % 60;
  const period = hour24 >= 12 ? 'PM' : 'AM';
  const hour12 = hour24 % 12 || 12;
  return `${hour12}:${String(minute).padStart(2, '0')} ${period}`;
};

export const formatTimeRange = (startMinutes: number, durationMinutes: number) =>
  `${formatTimeFromMinutes(startMinutes)} - ${formatTimeFromMinutes(
    startMinutes + durationMinutes,
  )}`;

export const formatDuration = (durationMinutes: number) => {
  const hours = Math.floor(durationMinutes / 60);
  const minutes = durationMinutes % 60;
  if (hours && minutes) return `${hours}h ${minutes}m`;
  if (hours) return `${hours}h`;
  return `${minutes}m`;
};

export const useLearningSchedule = () => {
  const [data, setData] = useState<LearningScheduleData>(DEFAULT_DATA);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    const syncFromStorage = () => {
      try {
        setData(readStoredData());
      } catch (error) {
        console.error('Unable to restore the learning schedule.', error);
      }
    };

    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY || event.key === null) {
        syncFromStorage();
      }
    };

    syncFromStorage();
    Promise.resolve().then(() => {
      if (active) setReady(true);
    });
    window.addEventListener('storage', handleStorage);
    return () => {
      active = false;
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Unable to save the learning schedule.', error);
    }
  }, [data, ready]);

  const updateCalendarSessions = (
    update:
      | CalendarSession[]
      | ((current: CalendarSession[]) => CalendarSession[]),
  ) => {
    setData((current) => ({
      ...current,
      calendarSessions:
        typeof update === 'function'
          ? update(current.calendarSessions)
          : update,
    }));
  };

  const updateOccurrence = (
    sessionId: string,
    dateKey: string,
    occurrenceUpdate: ScheduleOccurrence,
  ) => {
    const key = getOccurrenceKey(sessionId, dateKey);
    setData((current) => ({
      ...current,
      occurrences: {
        ...current.occurrences,
        [key]: {
          ...current.occurrences[key],
          ...occurrenceUpdate,
        },
      },
    }));
  };

  return {
    calendarSessions: data.calendarSessions,
    occurrences: data.occurrences,
    ready,
    updateCalendarSessions,
    updateOccurrence,
  };
};
