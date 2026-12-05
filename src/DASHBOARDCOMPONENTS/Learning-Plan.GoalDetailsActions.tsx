"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Trash2 } from "lucide-react";
import { deleteLearningGoal } from "./Learning-Plan.GoalChanges";

type LearningPlanGoalDetailsActionsProps = {
  goalId: string;
  title: string;
  targetDate: string;
  progress: number;
};

export default function LearningPlanGoalDetailsActions({
  goalId,
  title: initialTitle,
  targetDate: initialTargetDate,
  progress: initialProgress,
}: LearningPlanGoalDetailsActionsProps) {
  const router = useRouter();
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const openEditForm = () => {
    const query = new URLSearchParams({
      mode: "edit",
      id: goalId,
      title: initialTitle,
      targetDate: initialTargetDate,
      progress: String(initialProgress),
    });
    router.push(`/create-plan?${query.toString()}`);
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
          onClick={openEditForm}
          className="inline-flex items-center gap-1.5 rounded-xl border border-(--border-color) bg-(--card-bg) px-3 py-2 text-xs font-semibold text-(--text-primary) transition hover:border-(--accent-color) hover:text-(--accent-color) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-color)"
        >
          <Pencil className="h-3.5 w-3.5" />
          Edit
        </button>
        <button
          type="button"
          onClick={() => setIsDeleteDialogOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-(--card-bg) px-3 py-2 text-xs font-semibold text-red-600 transition hover:border-red-400 hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Delete
        </button>
      </div>

      {isDeleteDialogOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <section
            aria-labelledby="goal-action-title"
            aria-modal="true"
            className="w-full max-w-md rounded-2xl border border-(--border-color) bg-(--card-bg) p-5 shadow-xl sm:p-6"
            role="dialog"
          >
            <h2
              className="text-lg font-bold text-(--text-primary)"
              id="goal-action-title"
            >
              Delete this goal?
            </h2>
            <p className="mt-2 text-sm leading-6 text-(--text-secondary)">
              “{initialTitle}” will be removed from your learning goals for this
              browser session.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                className="rounded-xl border border-(--border-color) px-4 py-2 text-sm font-semibold text-(--text-secondary) hover:bg-(--accent-soft)"
                onClick={() => setIsDeleteDialogOpen(false)}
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
          </section>
        </div>
      )}
    </>
  );
}
