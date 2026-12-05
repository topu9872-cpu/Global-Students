import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Check,
  CheckSquare,
  FileText,
  PlusCircle,
  Target,
  Trophy,
  Zap,
} from "lucide-react";
import type {
  LearningGoal,
  Priority,
  TaskItem,
} from "./Dashboard_Types.ts/Plan";
import CircularProgress from "./Learning-Plan.CircularProgress";
import {
  getLearningGoalChangesSnapshot,
  parseLearningGoalChangesSnapshot,
  subscribeToLearningGoalChanges,
} from "./Learning-Plan.GoalChanges";

type LearningPlanGoalsTasksProps = {
  goals: LearningGoal[];
  tasks: TaskItem[];
  onToggleTask: (id: string) => void;
  onOpenModal: (modal: "session" | "goal" | "task") => void;
  onManageCalendar: () => void;
};

const PRIORITY_STYLES: Record<Priority, string> = {
  High: "bg-[#FBE4DF] text-[#C85A48]",
  Medium: "bg-[#DFEAFB] text-[#4572B8]",
  Low: "bg-[#E1F2E8] text-[#458767]",
};

export default function LearningPlanGoalsTasks({
  goals,
  tasks,
  onToggleTask,
  onOpenModal,
  onManageCalendar,
}: LearningPlanGoalsTasksProps) {
  const [showAllGoals, setShowAllGoals] = useState(false);
  const [showAllTasks, setShowAllTasks] = useState(false);
  const goalChangesSnapshot = useSyncExternalStore(
    subscribeToLearningGoalChanges,
    () => getLearningGoalChangesSnapshot(goals.map((goal) => goal.id)),
    () => "[]",
  );
  const visibleTasks = showAllTasks ? tasks : tasks.slice(0, 2);
  const goalChanges = useMemo(
    () =>
      new Map(
        parseLearningGoalChangesSnapshot(goalChangesSnapshot).map((change) => [
          change.id,
          change,
        ]),
      ),
    [goalChangesSnapshot],
  );
  const updatedGoals = goals
    .filter((goal) => !goalChanges.get(goal.id)?.deleted)
    .map((goal) => ({
      ...goal,
      ...goalChanges.get(goal.id)?.update,
    }));
  const visibleGoals = showAllGoals ? updatedGoals : updatedGoals.slice(0, 2);

  return (
    <section className="grid grid-cols-1 auto-rows-fr lg:grid-cols-12 items-stretch gap-6">
      {/* Your Learning Goals */}
      <div className="h-full lg:col-span-6 bg-(--card-bg) rounded-2xl p-6 shadow-[0_2px_10px_rgba(20,35,75,0.03)] border border-(--border-color)">
        <div className="flex items-center justify-between pb-4 border-b border-(--border-color)">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-[#E09256]" />
            <h3 className="text-lg font-extrabold text-(--text-primary)">
              Your Learning Goals
            </h3>
          </div>
          <button
            type="button"
            aria-expanded={showAllGoals}
            onClick={() => setShowAllGoals((showAll) => !showAll)}
            className="text-xs font-bold text-(--accent-color) hover:underline flex items-center gap-1"
          >
            {showAllGoals ? "Show Less" : "View All"}
            <ArrowRight
              className={`w-3.5 h-3.5 transition-transform ${
                showAllGoals ? "rotate-90" : ""
              }`}
            />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          {visibleGoals.map((goal) => (
            <div key={goal.id} className="flex items-center gap-3 sm:gap-4">
              <CircularProgress
                key={`${goal.id}-${showAllGoals}`}
                percentage={goal.progress}
                color={goal.color}
                trackColor={goal.trackColor}
              />
              <div className="min-w-0 flex-1">
                <h4 className="truncate text-sm font-bold text-(--text-primary)">
                  {goal.title}
                </h4>
                <div className="mt-1.5 flex items-center gap-3">
                  <span className="shrink-0 text-[length:var(--font-size-11)] text-(--text-secondary)">
                    Target: {goal.targetDate}
                  </span>
                  <div
                    className="h-1.5 flex-1 overflow-hidden rounded-full"
                    style={{ backgroundColor: goal.trackColor }}
                  >
                    <div
                      className="h-full origin-left rounded-full transition-[width] duration-500 ease-out motion-safe:animate-[goal-progress-fill_900ms_cubic-bezier(0.16,1,0.3,1)_both]"
                      key={`${goal.id}-${showAllGoals}`}
                      style={{
                        width: `${goal.progress}%`,
                        backgroundColor: goal.color,
                      }}
                    />
                  </div>
                </div>
              </div>
              <Link
                href={{
                  pathname: `/learning-plan/goals/${encodeURIComponent(goal.id)}`,
                  query: {
                    title: goal.title,
                    targetDate: goal.targetDate,
                    progress: String(goal.progress),
                  },
                }}
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-(--border-color) px-2.5 py-1.5 text-xs font-semibold text-(--text-secondary) transition hover:border-(--accent-color) hover:text-(--accent-color) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-color)"
              >
                Details
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming Tasks */}
      <div className="h-full lg:col-span-6 bg-(--card-bg) rounded-2xl p-6 shadow-[0_2px_10px_rgba(20,35,75,0.03)] border border-(--border-color)">
        <div className="flex items-center justify-between pb-4 border-b border-(--border-color)">
          <div className="flex items-center gap-2">
            <CheckSquare className="w-5 h-5 text-(--accent-color)" />
            <h3 className="text-lg font-extrabold text-(--text-primary)">
              Upcoming Tasks
            </h3>
          </div>
          <button
            type="button"
            aria-expanded={showAllTasks}
            onClick={() => setShowAllTasks((showAll) => !showAll)}
            className="text-xs font-bold text-(--accent-color) hover:underline flex items-center gap-1"
          >
            {showAllTasks ? "Show Less" : "View All"}
            <ArrowRight
              className={`w-3.5 h-3.5 transition-transform ${
                showAllTasks ? "rotate-90" : ""
              }`}
            />
          </button>
        </div>

        <div className="mt-4 divide-y divide-(--border-color)">
          {visibleTasks.map((task) => (
            <div
              key={task.id}
              onClick={() => onToggleTask(task.id)}
              className="py-3.5 first:pt-1 last:pb-1 flex items-center justify-between gap-3 cursor-pointer group"
            >
              <div className="flex items-start gap-3 min-w-0">
                <div
                  className={`w-5 h-5 mt-0.5 rounded-md border flex items-center justify-center shrink-0 transition ${
                    task.completed
                      ? "bg-(--accent-color) border-(--accent-color) text-white"
                      : "border-(--border-color) group-hover:border-(--accent-color)"
                  }`}
                >
                  {task.completed && <Check className="w-3.5 h-3.5" />}
                </div>
                <div className="min-w-0">
                  <p
                    className={`text-sm font-bold truncate ${
                      task.completed
                        ? "line-through text-(--text-secondary)"
                        : "text-(--text-primary)"
                    }`}
                  >
                    {task.title}
                  </p>
                  <p className="text-xs text-(--text-secondary) mt-0.5">
                    {task.subject}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="flex items-center gap-1.5 text-xs font-medium text-(--text-secondary)">
                  <Calendar className="w-3.5 h-3.5 text-(--text-secondary)" />
                  <span>{task.dueDate}</span>
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-md text-[length:var(--font-size-11)] font-bold min-w-16 text-center ${
                    PRIORITY_STYLES[task.priority]
                  }`}
                >
                  {task.priority}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
