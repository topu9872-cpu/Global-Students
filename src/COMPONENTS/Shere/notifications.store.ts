"use client";

import { useEffect, useState } from "react";

export const mockNotifications = [
  {
    id: "study-plan",
    title: "Study plan updated",
    description: "Your weekly study plan is ready to review.",
    time: "2 min ago",
    read: false,
  },
  {
    id: "scholarship-match",
    title: "New scholarship match",
    description: "A scholarship may be a good fit for your profile.",
    time: "18 min ago",
    read: false,
  },
  {
    id: "study-reminder",
    title: "Study reminder",
    description: "Your planned study session starts soon.",
    time: "1 hr ago",
    read: false,
  },
  {
    id: "ai-summary",
    title: "AI summary ready",
    description: "Your biology notes summary is ready.",
    time: "3 hrs ago",
    read: true,
  },
  {
    id: "course-milestone",
    title: "Course milestone",
    description: "You completed 4 of 6 modules in Biology 101.",
    time: "Yesterday",
    read: true,
  },
  {
    id: "welcome",
    title: "Welcome to Global Students",
    description: "Set your goals to personalize your dashboard.",
    time: "2 days ago",
    read: true,
  },
];

type NotificationItem = (typeof mockNotifications)[number];

const storageKey = "global-students-notification-read-ids";
const updateEventName = "global-students-notifications-updated";

const readNotifications = (): NotificationItem[] => {
  const savedReadIds = window.localStorage.getItem(storageKey);
  if (savedReadIds === null) {
    return mockNotifications;
  }

  const parsed: unknown = JSON.parse(savedReadIds);
  if (
    !Array.isArray(parsed) ||
    !parsed.every((id: unknown) => typeof id === "string")
  ) {
    throw new Error("Saved notification read states are invalid.");
  }

  const readIds = new Set(parsed);
  return mockNotifications.map((notification) => ({
    ...notification,
    read: readIds.has(notification.id),
  }));
};

const areNotificationsEqual = (
  first: NotificationItem[],
  second: NotificationItem[],
) => {
  return (
    first.length === second.length &&
    first.every(
      (notification, index) =>
        notification.id === second[index].id &&
        notification.read === second[index].read,
    )
  );
};

export const useNotifications = () => {
  const [notifications, setNotifications] = useState(mockNotifications);

  useEffect(() => {
    const syncFromStorage = () => {
      try {
        const savedNotifications = readNotifications();
        setNotifications((current) =>
          areNotificationsEqual(current, savedNotifications)
            ? current
            : savedNotifications,
        );
      } catch (error) {
        console.error("Unable to restore notification read states.", error);
      };
    };

    const handleStorage = (event: StorageEvent) => {
      if (event.key === storageKey || event.key === null) {
        syncFromStorage();
      }
    };

    syncFromStorage();
    window.addEventListener(updateEventName, syncFromStorage);
    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener(updateEventName, syncFromStorage);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const updateNotifications = (nextNotifications: NotificationItem[]) => {
    setNotifications(nextNotifications);

    try {
      const readIds = nextNotifications
        .filter((notification) => notification.read)
        .map((notification) => notification.id);
      window.localStorage.setItem(storageKey, JSON.stringify(readIds));
    } catch (error) {
      console.error("Unable to save notification read states.", error);
    }

    window.dispatchEvent(new Event(updateEventName));
  };

  const markAllAsRead = () => {
    updateNotifications(
      notifications.map((notification) => ({ ...notification, read: true })),
    );
  };

  const markAsRead = (id: string) => {
    updateNotifications(
      notifications.map((notification) =>
        notification.id === id ? { ...notification, read: true } : notification,
      ),
    );
  };

  const unreadCount = notifications.filter(
    (notification) => !notification.read,
  ).length;

  return {
    notifications,
    unreadCount,
    markAllAsRead,
    markAsRead,
  };
}
