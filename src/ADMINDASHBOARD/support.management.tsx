"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Eye,
  Trash2,
  Archive,
  RotateCcw,
  Send,
  X,
} from "lucide-react";

import {
  SupportItem,
  SupportType,
  SupportStatus,
  SupportPriority,
} from "@/ADMINDASHBOARD/types/Support";

type Section =
  | "Support Requests"
  | "Feedback"
  | "Bug Reports"
  | "Feature Requests"
  | "Archived";

interface Props {
  section: Section;
  items: SupportItem[];
  setItems: React.Dispatch<React.SetStateAction<SupportItem[]>>;
}

const sections: { label: Section; type?: SupportType }[] = [
  { label: "Support Requests", type: "Support Request" },
  { label: "Feedback", type: "Feedback" },
  { label: "Bug Reports", type: "Bug Report" },
  { label: "Feature Requests", type: "Feature Request" },
  { label: "Archived" },
];

const statusOptions: SupportStatus[] = [
  "Open",
  "In Progress",
  "Resolved",
  "Rejected",
  "Planned",
  "Completed",
];

const priorityOptions: SupportPriority[] = [
  "Low",
  "Medium",
  "High",
  "Urgent",
];

const statusStyle: Record<SupportStatus, string> = {
  Open: "bg-sky-50 text-sky-700 ring-1 ring-inset ring-sky-600/20",
  "In Progress":
    "bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-600/20",
  Resolved:
    "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20",
  Rejected:
    "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-600/20",
  Planned:
    "bg-purple-50 text-purple-700 ring-1 ring-inset ring-purple-600/20",
  Completed:
    "bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-600/20",
  Archived: "bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-600/15",
};

const inputClass =
  "rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-2xs transition focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15 focus:outline-none";

export default function SupportManagement({
  section,
  items,
  setItems,
}: Props) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [selected, setSelected] = useState<SupportItem | null>(null);
  const [reply, setReply] = useState("");
  const [assignTo, setAssignTo] = useState("");
  const [showDelete, setShowDelete] = useState(false);

  const currentSection = sections.find((item) => item.label === section);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesSection =
        section === "Archived"
          ? item.status === "Archived"
          : item.type === currentSection?.type && item.status !== "Archived";

      const matchesSearch = [
        item.id,
        item.subject,
        item.userName,
        item.userEmail,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      const matchesPriority =
        priorityFilter === "All" || item.priority === priorityFilter;

      return (
        matchesSection &&
        matchesSearch &&
        matchesStatus &&
        matchesPriority
      );
    });
  }, [items, section, currentSection, search, statusFilter, priorityFilter]);

  const updateItem = (id: string, updates: Partial<SupportItem>) => {
    setItems((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, ...updates } : item
      )
    );

    setSelected((previous) =>
      previous?.id === id ? { ...previous, ...updates } : previous
    );
  };

  const handleReply = () => {
    if (!selected || !reply.trim()) return;

    const newReply = {
      id: `R-${Date.now()}`,
      sender: "Admin",
      message: reply.trim(),
      date: new Date().toISOString().slice(0, 10),
      isAdmin: true,
    };

    updateItem(selected.id, {
      replies: [...selected.replies, newReply],
      status: "In Progress",
    });

    setReply("");
  };

  const handleArchive = (item: SupportItem) => {
    updateItem(item.id, { status: "Archived" });
    setSelected(null);
  };

  const handleRestore = (item: SupportItem) => {
    updateItem(item.id, { status: "Resolved" });
  };

  const handleDelete = () => {
    if (!selected) return;

    setItems((previous) =>
      previous.filter((item) => item.id !== selected.id)
    );

    setSelected(null);
    setShowDelete(false);
  };

  const handleAssignment = () => {
    if (!selected || !assignTo.trim()) return;

    updateItem(selected.id, { assignedTo: assignTo.trim() });
    setAssignTo("");
  };

  const openDetails = (item: SupportItem) => {
    setSelected(item);
    setAssignTo(item.assignedTo === "Unassigned" ? "" : item.assignedTo);
  };

  return (
    <div className="space-y-5 bg-white text-slate-900">
      {/* Filter Bar */}
      <div className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 sm:grid-cols-2 lg:grid-cols-12">
        <div className="relative sm:col-span-2 lg:col-span-6">
          <Search
            size={18}
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400"
          />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by subject, user or ID..."
            className={`w-full pl-10 ${inputClass}`}
          />
        </div>

        <div className="lg:col-span-3">
          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            aria-label="Filter by status"
            className={`w-full ${inputClass}`}
          >
            <option value="All">All Statuses</option>
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-3">
          <select
            value={priorityFilter}
            onChange={(event) => setPriorityFilter(event.target.value)}
            aria-label="Filter by priority"
            className={`w-full ${inputClass}`}
          >
            <option value="All">All Priorities</option>
            {priorityOptions.map((priority) => (
              <option key={priority} value={priority}>
                {priority}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main List / Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
        <div className="flex flex-col justify-between gap-2 border-b border-slate-100 bg-slate-50/60 px-5 py-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              {section}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              {filteredItems.length}{" "}
              {filteredItems.length === 1 ? "result" : "results"} found
            </p>
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="px-5 py-14 text-center text-sm text-slate-500">
            No items found.
          </div>
        ) : (
          <>
            {/* Mobile Cards */}
            <div className="divide-y divide-slate-100 md:hidden">
              {filteredItems.map((item) => (
                <div key={item.id} className="space-y-3 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900">
                        {item.subject}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {item.id} · {item.category}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyle[item.status]}`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                    <span>
                      {item.userName} ({item.userEmail})
                    </span>
                    <span className="font-medium text-slate-700">
                      Priority: {item.priority}
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 pt-2.5">
                    <span className="text-xs text-slate-400">
                      {item.createdAt}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openDetails(item)}
                        title="View details"
                        className="rounded-lg p-2 text-slate-600 transition hover:bg-teal-50 hover:text-teal-700"
                      >
                        <Eye size={17} />
                      </button>

                      {section === "Archived" ? (
                        <button
                          type="button"
                          onClick={() => handleRestore(item)}
                          title="Restore"
                          className="rounded-lg p-2 text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-700"
                        >
                          <RotateCcw size={17} />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleArchive(item)}
                          title="Archive"
                          className="rounded-lg p-2 text-slate-600 transition hover:bg-amber-50 hover:text-amber-700"
                        >
                          <Archive size={17} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-212 text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50/90 text-xs font-semibold tracking-wide text-slate-500 uppercase">
                  <tr>
                    <th className="px-5 py-3.5">Request</th>
                    <th className="px-5 py-3.5">User</th>
                    <th className="px-5 py-3.5">Priority</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5">Date</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredItems.map((item) => (
                    <tr
                      key={item.id}
                      className="transition hover:bg-slate-50/80"
                    >
                      <td className="px-5 py-4">
                        <p className="font-medium text-slate-900">
                          {item.subject}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {item.id} · {item.category}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-medium text-slate-800">
                          {item.userName}
                        </p>
                        <p className="text-xs text-slate-500">
                          {item.userEmail}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-slate-700">
                        {item.priority}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${statusStyle[item.status]}`}
                        >
                          {item.status}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-slate-500">
                        {item.createdAt}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => openDetails(item)}
                            title="View details"
                            className="rounded-lg p-2 text-slate-600 transition hover:bg-teal-50 hover:text-teal-700"
                          >
                            <Eye size={17} />
                          </button>

                          {section === "Archived" ? (
                            <button
                              type="button"
                              onClick={() => handleRestore(item)}
                              title="Restore"
                              className="rounded-lg p-2 text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-700"
                            >
                              <RotateCcw size={17} />
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleArchive(item)}
                              title="Archive"
                              className="rounded-lg p-2 text-slate-600 transition hover:bg-amber-50 hover:text-amber-700"
                            >
                              <Archive size={17} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      {/* Details Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 backdrop-blur-[1px] sm:items-center sm:p-4">
          <div className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl border border-slate-200 bg-white shadow-xl sm:rounded-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-5 py-4 sm:px-6">
              <div>
                <h2 className="text-base font-semibold text-slate-900 sm:text-lg">
                  Request Details
                </h2>
                <p className="mt-0.5 font-mono text-xs text-slate-400">
                  {selected.id}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close details"
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-5 overflow-y-auto p-5 sm:p-6">
              <div>
                <p className="text-lg font-semibold text-slate-900">
                  {selected.subject}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {selected.type} · {selected.category}
                </p>
                <p className="mt-3.5 text-sm leading-6 text-slate-700">
                  {selected.description}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-medium text-slate-500">User</p>
                  <p className="mt-1 text-sm font-medium text-slate-900">
                    {selected.userName}
                  </p>
                  <p className="text-xs text-slate-500">
                    {selected.userEmail}
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-500">
                    Priority
                  </label>
                  <select
                    value={selected.priority}
                    onChange={(event) =>
                      updateItem(selected.id, {
                        priority: event.target.value as SupportPriority,
                      })
                    }
                    className={`mt-1 w-full ${inputClass}`}
                  >
                    {priorityOptions.map((priority) => (
                      <option key={priority} value={priority}>
                        {priority}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-500">
                    Status
                  </label>
                  <select
                    value={selected.status}
                    onChange={(event) =>
                      updateItem(selected.id, {
                        status: event.target.value as SupportStatus,
                      })
                    }
                    className={`mt-1 w-full ${inputClass}`}
                  >
                    {statusOptions.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-500">
                    Assigned Staff
                  </label>
                  <div className="mt-1 flex gap-2">
                    <input
                      value={assignTo}
                      onChange={(event) => setAssignTo(event.target.value)}
                      placeholder="Staff name"
                      className={`min-w-0 flex-1 ${inputClass}`}
                    />
                    <button
                      type="button"
                      onClick={handleAssignment}
                      className="rounded-xl bg-teal-700 px-3.5 py-2.5 text-xs font-medium text-white transition hover:bg-teal-800"
                    >
                      Assign
                    </button>
                  </div>
                </div>
              </div>

              {selected.rating !== undefined && (
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    User Rating
                  </p>
                  <p className="mt-1 text-sm font-semibold text-amber-600">
                    {selected.rating} / 5
                  </p>
                </div>
              )}

              <div className="border-t border-slate-200 pt-4">
                <h3 className="text-sm font-semibold text-slate-900">
                  Conversation ({selected.replies.length})
                </h3>

                <div className="mt-3 space-y-3">
                  {selected.replies.map((message) => (
                    <div
                      key={message.id}
                      className={`rounded-xl border p-3.5 ${
                        message.isAdmin
                          ? "ml-4 border-teal-200/80 bg-teal-50/80 sm:ml-8"
                          : "mr-4 border-slate-200/80 bg-slate-50 sm:mr-8"
                      }`}
                    >
                      <div className="flex justify-between gap-2">
                        <p className="text-xs font-semibold text-slate-800">
                          {message.sender}
                        </p>
                        <p className="text-xs text-slate-400">
                          {message.date}
                        </p>
                      </div>
                      <p className="mt-1.5 text-sm text-slate-700">
                        {message.message}
                      </p>
                    </div>
                  ))}

                  {selected.replies.length === 0 && (
                    <p className="text-sm text-slate-500">
                      No replies yet.
                    </p>
                  )}
                </div>

                {selected.type === "Support Request" && (
                  <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                    <input
                      value={reply}
                      onChange={(event) => setReply(event.target.value)}
                      placeholder="Write a reply..."
                      onKeyDown={(event) => {
                        if (event.key === "Enter") handleReply();
                      }}
                      className={`min-w-0 flex-1 ${inputClass}`}
                    />
                    <button
                      type="button"
                      onClick={handleReply}
                      disabled={!reply.trim()}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Send size={15} />
                      <span>Reply</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
                <button
                  type="button"
                  onClick={() => setShowDelete(true)}
                  className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-white px-3.5 py-2 text-sm font-medium text-rose-600 transition hover:bg-rose-50"
                >
                  <Trash2 size={16} />
                  <span>Delete</span>
                </button>

                {selected.status === "Archived" ? (
                  <button
                    type="button"
                    onClick={() => handleRestore(selected)}
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-800"
                  >
                    <RotateCcw size={16} />
                    <span>Restore</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleArchive(selected)}
                    className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
                  >
                    <Archive size={16} />
                    <span>Archive</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDelete && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 backdrop-blur-[1px] sm:items-center sm:p-4">
          <div className="w-full max-w-sm rounded-t-2xl border border-slate-200 bg-white p-6 shadow-xl sm:rounded-2xl">
            <h3 className="text-base font-semibold text-slate-900">
              Delete this item?
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              This action cannot be undone. Are you sure you want to permanently
              delete this item?
            </p>

            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end sm:gap-3">
              <button
                type="button"
                onClick={() => setShowDelete(false)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-rose-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}