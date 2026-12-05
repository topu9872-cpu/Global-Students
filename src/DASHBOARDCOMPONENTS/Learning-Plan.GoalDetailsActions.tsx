"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Trash2 } from "lucide-react";
import {
  deleteLearningGoal,
  saveLearningGoalUpdate,
} from "./Learning-Plan.GoalChanges";

type LearningPlanGoalDetailsActionsProps = {
  goalId: string;
  title: string;
  targetDate: string;
  progress: number;
};

const INPUT_CLASS =
  "mt-1 w-full rounded-xl border border-(--border-color) bg-(--page-bg) px-3 py-2.5 text-sm text-(--text-primary) outline-none focus:border-(--accent-color) focus:ring-2 focus:ring-(--accent-soft)";

export default function LearningPlanGoalDetailsActions({
  goalId,
  title: initialTitle,
  targetDate: initialTargetDate,
  progress: initialProgress,
}: LearningPlanGoalDetailsActionsProps) {
  const router = useRouter();
  const [dialog, setDialog] = useState<"edit" | "delete" | null>(null);
  const [title, setTitle] = useState(initialTitle);
  const [targetDate, setTargetDate] = useState(initialTargetDate);
  const [progress, setProgress] = useState(String(initialProgress));
  const [error, setError] = useState("");

  const saveChanges = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalizedTitle = title.trim();
    const normalizedDate = targetDate.trim();
    const normalizedProgress = Number(progress);

    if (
      !normalizedTitle ||
      !normalizedDate ||
      !Number.isFinite(normalizedProgress) ||
      normalizedProgress < 0 ||
      normalizedProgress > 100
    ) {
      setError("Enter a title, target date, and progress from 0 to 100.");
      return;
    }

    const update = {
      title: normalizedTitle,
      targetDate: normalizedDate,
      progress: normalizedProgress,
    };
    saveLearningGoalUpdate(goalId, update);

    const query = new URLSearchParams({
      title: update.title,
      targetDate: update.targetDate,
      progress: String(update.progress),
    });
    router.replace(
      `/learning-plan/goals/${encodeURIComponent(goalId)}?${query.toString()}`,
      { scroll: false },
    );
    setError("");
    setDialog(null);
  };

  const confirmDelete = () => {
    deleteLearningGoal(goalId);
    router.push("/learning-plan");
  };

  return (
    <>
      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={() => {
            setTitle(initialTitle);
            setTargetDate(initialTargetDate);
            setProgress(String(initialProgress));
            setError("");
            setDialog("edit");
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-(--border-color) bg-(--card-bg) px-3 py-2 text-xs font-semibold text-(--text-primary) transition hover:border-(--accent-color) hover:text-(--accent-color) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-color)"
        >
          <Pencil className="h-3.5 w-3.5" />
          Edit
        </button>
        <button
          type="button"
          onClick={() => setDialog("delete")}
          className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-(--card-bg) px-3 py-2 text-xs font-semibold text-red-600 transition hover:border-red-400 hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Delete
        </button>
      </div>

      {dialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <section
            aria-labelledby="goal-action-title"
            aria-modal="true"
            className="w-full max-w-md rounded-2xl border border-(--border-color) bg-(--card-bg) p-5 shadow-xl sm:p-6"
            role="dialog"
          >
            {dialog === "edit" ? (
              <form onSubmit={saveChanges}>
                <h2
                  className="text-lg font-bold text-(--text-primary)"
                  id="goal-action-title"
                >
                  Edit learning goal
                </h2>
                <div className="mt-4 space-y-3">
                  <label className="block text-xs font-semibold text-(--text-secondary)">
                    Goal title
                    <input
                      autoFocus
                      className={INPUT_CLASS}
                      onChange={(event) => setTitle(event.target.value)}
                      value={title}
                    />
                  </label>
                  <label className="block text-xs font-semibold text-(--text-secondary)">
                    Target date
                    <input
                      className={INPUT_CLASS}
                      onChange={(event) => setTargetDate(event.target.value)}
                      value={targetDate}
                    />
                  </label>
                  <label className="block text-xs font-semibold text-(--text-secondary)">
                    Progress (%)
                    <input
                      className={INPUT_CLASS}
                      max="100"
                      min="0"
                      onChange={(event) => setProgress(event.target.value)}
                      type="number"
                      value={progress}
                    />
                  </label>
                </div>
                {error && (
                  <p className="mt-3 text-xs font-medium text-red-600">
                    {error}
                  </p>
                )}
                <div className="mt-5 flex justify-end gap-2">
                  <button
                    className="rounded-xl border border-(--border-color) px-4 py-2 text-sm font-semibold text-(--text-secondary) hover:bg-(--accent-soft)"
                    onClick={() => setDialog(null)}
                    type="button"
                  >
                    Cancel
                  </button>
                  <button
                    className="rounded-xl bg-(--accent-color) px-4 py-2 text-sm font-semibold text-white hover:brightness-95"
                    type="submit"
                  >
                    Save changes
                  </button>
                </div>
              </form>
            ) : (
              <>
                <h2
                  className="text-lg font-bold text-(--text-primary)"
                  id="goal-action-title"
                >
                  Delete this goal?
                </h2>
                <p className="mt-2 text-sm leading-6 text-(--text-secondary)">
                  “{initialTitle}” will be removed from your learning goals for
                  this browser session.
                </p>
                <div className="mt-5 flex justify-end gap-2">
                  <button
                    className="rounded-xl border border-(--border-color) px-4 py-2 text-sm font-semibold text-(--text-secondary) hover:bg-(--accent-soft)"
                    onClick={() => setDialog(null)}
                    type="button"
                  >
                    Cancel
                  </button>
                  <button
                    className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
                    onClick={confirmDelete}
                    type="button"
                  >
                    Delete goal
                  </button>
                </div>
              </>
            )}
          </section>
        </div>
      )}
    </>
  );
}
