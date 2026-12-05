"use client";

import { useMemo, useState } from "react";
import {
  GraduationCap,
  Plus,
  MessageSquare,
  PanelLeftClose,
  PanelLeftOpen,
  X,
  MoreHorizontal,
  Pin,
  PinOff,
  Pencil,
  Trash2,
  Check,
  Settings,
  MessageCircle,
  Crown,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

import type {
  ChatSession,
  SidebarProps,
} from "./Dashboard_Types.ts/MainDashbord";

const SAMPLE_AI_USAGE_COUNT = 68;
const SAMPLE_AI_USAGE_LIMIT = 100;

const Sidebar = ({
  isCollapsed,
  setIsCollapsed,
  isMobileOpen,
  setIsMobileOpen,
  sessions,
  activeSessionId,
  pinnedSessionIds,
  onSelectSession,
  onNewChat,
  onTogglePinSession,
  onRenameSession,
  onDeleteSession,
  onSettings,
}: SidebarProps) => {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [editingSessionId, setEditingSessionId] = useState<string | null>(null);

  const [editingTitle, setEditingTitle] = useState("");

  const pinnedSessions = useMemo(
    () => sessions.filter((session) => pinnedSessionIds.includes(session.id)),
    [sessions, pinnedSessionIds],
  );

  const recentSessions = useMemo(
    () => sessions.filter((session) => !pinnedSessionIds.includes(session.id)),
    [sessions, pinnedSessionIds],
  );

  const handleNewChat = () => {
    onNewChat();
    setIsMobileOpen(false);
    setOpenMenuId(null);
  };

  const handleSelectSession = (id: string) => {
    onSelectSession(id);
    setIsMobileOpen(false);
    setOpenMenuId(null);
  };

  const handleStartRename = (id: string, title: string) => {
    setEditingSessionId(id);
    setEditingTitle(title);
    setOpenMenuId(null);
  };

  const handleSaveRename = (id: string) => {
    const title = editingTitle.trim();

    if (title) {
      onRenameSession(id, title);
    }

    setEditingSessionId(null);
    setEditingTitle("");
  };

  const renderSession = (session: ChatSession, collapsed: boolean) => {
    const selected = activeSessionId === session.id;
    const pinned = pinnedSessionIds.includes(session.id);
    const editing = editingSessionId === session.id;
    const menuOpen = openMenuId === session.id;

    return (
      <div key={session.id} className="group relative">
        <div
          className={`flex min-w-0 items-center gap-2 rounded-lg transition-colors ${
            selected
              ? "bg-(--accent-soft) text-(--accent-color)"
              : "text-(--text-secondary) hover:bg-(--accent-soft)"
          }`}
        >
          <button
            type="button"
            onClick={() => handleSelectSession(session.id)}
            title={collapsed ? session.title : undefined}
            className={`flex min-w-0 items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm ${
              collapsed
                ? "flex-1 justify-center px-0"
                : editing
                  ? "shrink-0"
                  : "flex-1"
            }`}
          >
            <MessageSquare
              size={16}
              className={`shrink-0 ${
                selected ? "text-(--accent-color)" : "text-(--text-secondary)"
              }`}
            />

            {!collapsed && !editing && (
              <span className="min-w-0 flex-1 truncate font-medium">
                {session.title || "New conversation"}
              </span>
            )}
          </button>

          {!collapsed && editing && (
            <>
              <input
                autoFocus
                value={editingTitle}
                onChange={(event) => setEditingTitle(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    handleSaveRename(session.id);
                  }

                  if (event.key === "Escape") {
                    setEditingSessionId(null);
                    setEditingTitle("");
                  }
                }}
                className="min-w-0 flex-1 rounded border border-(--accent-color) bg-(--card-bg) px-2 py-1 text-xs text-(--text-primary) outline-none focus:ring-2 focus:ring-(--accent-soft)"
              />
              <button
                type="button"
                onClick={() => handleSaveRename(session.id)}
                aria-label="Save chat name"
                className="rounded-md p-1 text-(--accent-color) hover:bg-(--accent-soft)"
              >
                <Check size={15} />
              </button>
            </>
          )}

          {!collapsed && !editing && (
            <>
              {pinned && (
                <Pin size={12} className="shrink-0 text-(--accent-color)" />
              )}

              <button
                type="button"
                onClick={() => setOpenMenuId(menuOpen ? null : session.id)}
                aria-label={`Options for ${session.title}`}
                aria-expanded={menuOpen}
                className={`shrink-0 rounded-md p-1.5 text-(--text-secondary) transition hover:bg-(--accent-soft) hover:text-(--text-primary) ${
                  menuOpen
                    ? "opacity-100"
                    : "opacity-0 group-hover:opacity-100 focus:opacity-100"
                }`}
              >
                <MoreHorizontal size={17} />
              </button>
            </>
          )}
        </div>

        {/* Chat Options */}
        {menuOpen && !collapsed && (
          <div className="absolute right-2 top-10 z-40 w-48 rounded-xl border border-(--border-color) bg-(--card-bg) p-1.5 shadow-lg">
            <button
              type="button"
              onClick={() => {
                onTogglePinSession(session.id);
                setOpenMenuId(null);
              }}
              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-xs font-medium text-(--text-primary) transition hover:bg-(--accent-soft)"
            >
              {pinned ? <PinOff size={15} /> : <Pin size={15} />}
              {pinned ? "Unpin chat" : "Pin chat"}
            </button>

            <button
              type="button"
              onClick={() => handleStartRename(session.id, session.title)}
              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-xs font-medium text-(--text-primary) transition hover:bg-(--accent-soft)"
            >
              <Pencil size={15} />
              Rename
            </button>

            <div className="my-1 border-t border-(--border-color)" />

            <button
              type="button"
              onClick={() => {
                onDeleteSession(session.id);
                setOpenMenuId(null);
              }}
              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-xs font-medium text-red-600 transition hover:bg-red-50"
            >
              <Trash2 size={15} />
              Delete chat
            </button>
          </div>
        )}
      </div>
    );
  };

  const renderSidebarContent = (collapsed: boolean, mobile = false) => (
    <div className="flex h-full min-h-0 flex-col border-r border-(--border-color) bg-(--card-bg) text-(--text-primary)">
      {/* Brand Header */}
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-(--border-color) px-4">
        {!collapsed && (
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-(--accent-color) text-white">
              <GraduationCap size={21} />
            </div>

            <div className="leading-tight">
              <span className="block text-sm font-bold text-(--text-primary)">
                Global
              </span>
              <span className="block text-xs font-semibold text-(--accent-color)">
                Students
              </span>
            </div>
          </div>
        )}

        {mobile ? (
          <button
            type="button"
            onClick={() => setIsMobileOpen(false)}
            aria-label="Close sidebar"
            className="ml-auto rounded-lg p-2 text-(--text-secondary) transition hover:bg-(--accent-soft)"
          >
            <X size={19} />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setIsCollapsed(!collapsed)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="ml-auto hidden rounded-lg p-2 text-(--text-secondary) transition hover:bg-(--accent-soft) hover:text-(--text-primary) lg:flex"
          >
            {collapsed ? (
              <PanelLeftOpen size={19} />
            ) : (
              <PanelLeftClose size={19} />
            )}
          </button>
        )}
      </div>

      {/* New Chat */}
      <div className="shrink-0 p-2">
        <button
          type="button"
          onClick={handleNewChat}
          title={collapsed ? "New Study Chat" : undefined}
          className={`flex w-full items-center gap-3 rounded-xl border border-(--border-color) bg-(--card-bg) px-3 py-2 text-sm font-semibold text-(--text-primary) shadow-sm transition hover:border-(--accent-color) hover:bg-(--accent-soft) hover:text-(--accent-color) ${
            collapsed ? "justify-center px-0" : ""
          }`}
        >
          <Plus size={18} className="shrink-0 text-(--accent-color)" />
          {!collapsed && <span>New Study Chat</span>}
        </button>
      </div>

      {/* Chat History */}
      <div
        className="min-h-0 flex-1 space-y-4 overflow-y-auto px-2.5 pb-3"
        onClick={() => {
          if (openMenuId) setOpenMenuId(null);
        }}
      >
        {pinnedSessions.length > 0 && (
          <section className="space-y-1">
            {!collapsed && (
              <div className="flex items-center gap-2 px-3 pb-2 pt-1">
                <Pin size={12} className="text-(--accent-color)" />
                <p className="text-[length:var(--font-size-10)] font-bold uppercase tracking-wider text-(--text-secondary)">
                  Pinned
                </p>
              </div>
            )}

            {pinnedSessions.map((session) => renderSession(session, collapsed))}
          </section>
        )}

        <section className="space-y-0.5">
          {!collapsed && (
            <p className="px-3 pb-1.5 pt-1 text-[length:var(--font-size-10)] font-bold uppercase tracking-wider text-(--text-secondary)">
              Recent Chats
            </p>
          )}

          {recentSessions.length > 0 ? (
            recentSessions.map((session) => renderSession(session, collapsed))
          ) : sessions.length === 0 ? (
            <div className={`px-3 py-8 text-center ${collapsed ? "px-0" : ""}`}>
              <MessageCircle size={22} className="mx-auto text-(--text-secondary)" />

              {!collapsed && (
                <p className="mt-3 text-xs leading-5 text-(--text-secondary)">
                  Your study conversations will appear here.
                </p>
              )}
            </div>
          ) : null}
        </section>
      </div>

      {/* AI Usage */}
      <div className="shrink-0 px-2 pt-2">
        {collapsed ? (
          <div
            title={`Sample AI usage: ${SAMPLE_AI_USAGE_COUNT} of ${SAMPLE_AI_USAGE_LIMIT} prompts`}
            aria-label={`Sample AI usage: ${SAMPLE_AI_USAGE_COUNT} of ${SAMPLE_AI_USAGE_LIMIT} prompts`}
            className="flex h-10 w-full items-center justify-center rounded-xl bg-(--accent-soft) text-(--accent-color)"
          >
            <Sparkles className="h-5 w-5" />
          </div>
        ) : (
          <section
            aria-label={`Sample AI usage, ${SAMPLE_AI_USAGE_COUNT} of ${SAMPLE_AI_USAGE_LIMIT} prompts`}
            className="rounded-xl bg-(--accent-soft) p-2.5"
          >
            <div
              aria-valuemax={100}
              aria-valuemin={0}
              aria-valuenow={SAMPLE_AI_USAGE_COUNT}
              className="h-1.5 w-full overflow-hidden rounded-full bg-(--card-bg)"
              role="progressbar"
            >
              <div
                className="h-full rounded-full bg-(--accent-color)"
                style={{
                  width: `${(SAMPLE_AI_USAGE_COUNT / SAMPLE_AI_USAGE_LIMIT) * 100}%`,
                }}
              />
            </div>
          </section>
        )}
      </div>

      {/* Premium Access */}
      <div className="shrink-0 px-2 pt-2">
        {collapsed ? (
          <Link
            href="/pricing"
            title="Premium Access"
            aria-label="Go to Premium Access"
            className="flex h-10 w-full items-center justify-center rounded-xl bg-(--accent-soft) text-yellow-500 transition hover:bg-(--accent-color) hover:text-white"
          >
            <Crown className="h-5 w-5" />
          </Link>
        ) : (
          <section className="rounded-xl border border-(--border-color) bg-(--accent-soft) p-2.5">
            <div className="flex items-center gap-1.5">
              <Crown className="h-4 w-4 shrink-0 fill-yellow-500 text-yellow-500" />
              <h2 className="text-xs font-bold text-(--text-primary)">
                Premium Access
              </h2>
            </div>
            <p className="mt-1 text-[length:var(--font-size-10)] leading-4 text-(--text-secondary)">
              Unlock more features &amp; opportunities.
            </p>
            <ul className="mt-1 flex flex-wrap gap-x-2 gap-y-1 text-[length:var(--font-size-10)] text-(--text-primary)">
              <li className="flex items-center gap-1 whitespace-nowrap">
                <Check className="h-3 w-3 shrink-0 text-(--accent-color)" />
                Advanced AI Tools
              </li>
              <li className="flex items-center gap-1 whitespace-nowrap">
                <Check className="h-3 w-3 shrink-0 text-(--accent-color)" />
                Exclusive Resources
              </li>
              <li className="flex items-center gap-1 whitespace-nowrap">
                <Check className="h-3 w-3 shrink-0 text-(--accent-color)" />
                Priority Support
              </li>
            </ul>
            <Link
              href="/pricing"
              className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-yellow-500 px-3 py-1.5 text-[length:var(--font-size-11)] font-bold text-white transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 focus-visible:ring-offset-2"
            >
              Go Premium
              <ArrowRight className="h-3 w-3" />
            </Link>
          </section>
        )}
      </div>

      {/* Bottom Settings */}
      {onSettings && (
        <div className="shrink-0 border-t border-(--border-color) p-3">
          <button
            type="button"
            onClick={onSettings}
            title={collapsed ? "Settings" : undefined}
            className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-(--text-secondary) transition hover:bg-(--accent-soft) hover:text-(--text-primary) ${
              collapsed ? "justify-center px-0" : ""
            }`}
          >
            <Settings size={17} />
            {!collapsed && <span>Settings</span>}
          </button>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden shrink-0 transition-[width] duration-300 lg:block ${
          isCollapsed ? "w-19" : "w-64"
        }`}
      >
        <div
          className="fixed bottom-0 left-0 z-30 transition-[width] duration-300"
          style={{ width: isCollapsed ? "76px" : "256px", top: "4rem" }}
        >
          {renderSidebarContent(isCollapsed)}
        </div>
      </aside>

      {/* Mobile Sidebar */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <button
            type="button"
            aria-label="Close sidebar"
            onClick={() => setIsMobileOpen(false)}
            className="absolute inset-0 bg-(--text-primary)/40 backdrop-blur-[2px]"
          />

          <aside className="relative z-10 h-full w-72 max-w-[85vw] animate-in slide-in-from-left duration-200">
            {renderSidebarContent(false, true)}
          </aside>
        </div>
      )}
    </>
  );
};

export default Sidebar;
