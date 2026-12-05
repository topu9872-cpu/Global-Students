"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Bell, X } from "lucide-react";
import { useNotifications } from "./notifications.store";

type NotificationsDropdownProps = {
  triggerClassName?: string;
  iconClassName?: string;
};

const NotificationsDropdown = ({
  triggerClassName = "relative shrink-0 rounded-full border border-(--border-color) bg-(--card-bg) p-2.5 text-(--text-primary) transition-colors hover:bg-(--accent-soft)",
  iconClassName = "h-4 w-4",
}: NotificationsDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [compactPosition, setCompactPosition] = useState<{
    top: number;
    left: number;
  } | null>(null);
  const { notifications, unreadCount, markAllAsRead, markAsRead } =
    useNotifications();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const compactPanelRef = useRef<HTMLElement>(null);
  const expandedPanelRef = useRef<HTMLElement>(null);
  const dropdownId = useId();
  const titleId = useId();

  useEffect(() => {
    if (!isOpen || isExpanded) {
      return;
    }

    const updateCompactPosition = () => {
      const trigger = triggerRef.current;
      const panel = compactPanelRef.current;
      if (!trigger || !panel) {
        return;
      }

      const triggerBounds = trigger.getBoundingClientRect();
      const panelWidth = panel.getBoundingClientRect().width;
      const viewportWidth = document.documentElement.clientWidth;
      const left = Math.max(
        8,
        Math.min(
          triggerBounds.right - panelWidth,
          viewportWidth - panelWidth - 8,
        ),
      );

      setCompactPosition({ top: triggerBounds.bottom + 12, left });
    };

    updateCompactPosition();
    window.addEventListener("resize", updateCompactPosition);
    window.addEventListener("scroll", updateCompactPosition, true);

    return () => {
      window.removeEventListener("resize", updateCompactPosition);
      window.removeEventListener("scroll", updateCompactPosition, true);
    };
  }, [isOpen, isExpanded]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) {
        return;
      }

      const clickedInside =
        dropdownRef.current?.contains(event.target) ||
        compactPanelRef.current?.contains(event.target) ||
        expandedPanelRef.current?.contains(event.target);
      if (!clickedInside) {
        setIsOpen(false);
        setIsExpanded(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        setIsExpanded(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const notificationRows = notifications.map((notification) => (
    <li
      key={notification.id}
      className="border-b border-(--border-color) last:border-b-0"
    >
      <button
        type="button"
        onClick={() => markAsRead(notification.id)}
        aria-label={`${notification.read ? "Read" : "Unread"} notification: ${notification.title}`}
        className={`flex w-full items-start gap-3 px-4 text-left transition-colors hover:bg-(--accent-soft) ${
          isExpanded ? "py-4 sm:px-6" : "py-3"
        } ${notification.read ? "" : "bg-(--accent-soft)/50"}`}
      >
        <span
          className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
            notification.read ? "bg-(--border-color)" : "bg-(--accent-color)"
          }`}
          aria-hidden="true"
        />
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
            <span className="text-sm font-semibold text-(--text-primary)">
              {notification.title}
            </span>
            <span
              className={`rounded-full px-2 py-0.5 text-[length:var(--font-size-10)] font-medium ${
                notification.read
                  ? "bg-(--page-bg) text-(--text-secondary)"
                  : "bg-(--accent-soft) text-(--accent-color)"
              }`}
            >
              {notification.read ? "Read" : "Unread"}
            </span>
          </span>
          <span className="mt-1 block text-xs leading-relaxed text-(--text-secondary)">
            {notification.description}
          </span>
          <span className="mt-1.5 block text-[length:var(--font-size-11)] text-(--text-secondary)">
            {notification.time}
          </span>
        </span>
      </button>
    </li>
  ));

  return (
    <div className="relative shrink-0" ref={dropdownRef}>
      <button
        ref={triggerRef}
        type="button"
        aria-label={
          unreadCount > 0
            ? `Notifications, ${unreadCount} unread`
            : "Notifications"
        }
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-controls={dropdownId}
        onClick={() => {
          setIsExpanded(false);
          setIsOpen((open) => !open);
        }}
        className={triggerClassName}
      >
        <Bell className={iconClassName} />
        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-(--accent-color) px-1 text-[length:var(--font-size-10)] font-bold text-white">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen &&
        !isExpanded &&
        createPortal(
          <section
            ref={compactPanelRef}
            role="dialog"
            id={dropdownId}
            aria-modal="false"
            aria-labelledby={titleId}
            style={
              compactPosition
                ? {
                    top: compactPosition.top,
                    left: compactPosition.left,
                  }
                : { visibility: "hidden" }
            }
            className="fixed z-50 flex max-h-[calc(100vh-6rem)] w-80 max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-(--border-color) bg-(--card-bg) text-(--text-primary) shadow-xl sm:w-96"
          >
            <div className="flex flex-col items-start gap-2 border-b border-(--border-color) px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
              <div className="min-w-0">
                <h2
                  id={titleId}
                  className="text-sm font-bold text-(--text-primary)"
                >
                  Notifications
                </h2>
                <p className="text-xs text-(--text-secondary)">
                  {unreadCount > 0
                    ? `${unreadCount} unread`
                    : "You’re all caught up"}
                </p>
              </div>
              <button
                type="button"
                onClick={markAllAsRead}
                disabled={unreadCount === 0}
                className="shrink-0 self-end text-xs font-semibold text-(--accent-color) hover:underline disabled:cursor-default disabled:no-underline disabled:opacity-60 sm:self-auto"
              >
                Mark all as read
              </button>
            </div>

            <ul className="overflow-y-auto overscroll-contain">
              {notificationRows}
            </ul>

            <button
              type="button"
              onClick={() => setIsExpanded(true)}
              className="border-t border-(--border-color) px-4 py-3 text-center text-sm font-semibold text-(--accent-color) transition-colors hover:bg-(--accent-soft)"
            >
              View all notifications
            </button>
          </section>,
          document.body,
        )}

      {isExpanded &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex justify-end bg-slate-950/45"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setIsOpen(false);
                setIsExpanded(false);
              }
            }}
          >
            <section
              ref={expandedPanelRef}
              role="dialog"
              id={dropdownId}
              aria-modal="true"
              aria-labelledby={titleId}
              className="flex h-full w-full max-w-xl flex-col border-l border-(--border-color) bg-(--card-bg) text-(--text-primary) shadow-2xl"
            >
              <div className="flex flex-col gap-3 border-b border-(--border-color) px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2
                      id={titleId}
                      className="text-lg font-bold text-(--text-primary)"
                    >
                      Notifications
                    </h2>
                    <p className="mt-1 text-sm text-(--text-secondary)">
                      {unreadCount > 0
                        ? `${unreadCount} unread`
                        : "You’re all caught up"}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Close notifications"
                    onClick={() => {
                      setIsOpen(false);
                      setIsExpanded(false);
                    }}
                    className="shrink-0 rounded-full p-2 text-(--text-secondary) transition-colors hover:bg-(--accent-soft) sm:hidden"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <div className="flex items-center justify-between gap-2 sm:justify-end">
                  <button
                    type="button"
                    onClick={markAllAsRead}
                    disabled={unreadCount === 0}
                    className="rounded-full px-3 py-2 text-xs font-semibold text-(--accent-color) transition-colors hover:bg-(--accent-soft) disabled:cursor-default disabled:opacity-60 sm:text-sm"
                  >
                    Mark all as read
                  </button>
                  <button
                    type="button"
                    aria-label="Close notifications"
                    onClick={() => {
                      setIsOpen(false);
                      setIsExpanded(false);
                    }}
                    className="hidden rounded-full p-2 text-(--text-secondary) transition-colors hover:bg-(--accent-soft) sm:inline-flex"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <ul className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
                {notificationRows}
              </ul>
            </section>
          </div>,
          document.body,
        )}
    </div>
  );
};

export default NotificationsDropdown;
