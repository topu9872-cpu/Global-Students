import {
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  CircleDashed,
  Clock3,
  Flame,
  Target,
  TrendingUp,
} from "lucide-react";
import OneByOneBack from "@/COMPONENTS/Shere/One_by_one_back";
import LearningPlanGoalDetailsActions from "@/DASHBOARDCOMPONENTS/Learning-Plan.GoalDetailsActions";
import type {
  GoalContent,
  LearningGoalDetailsPageProps,
} from "@/DASHBOARDCOMPONENTS/Dashboard_Types.ts/Plan.Details";

const SAMPLE_GOAL_CONTENT: Record<string, GoalContent> = {
  "goal-1": {
    description:
      "Build confidence with modern JavaScript, from core language concepts to advanced patterns used in real-world applications.",
    focusAreas: ["ES6+", "Async JavaScript", "Design patterns", "Capstone"],
    startDate: "Nov 3, 2026",
    weeklyHours: "4 hours",
    streak: "6 days",
    milestones: [
      "Review JavaScript fundamentals",
      "Practice functions and objects",
      "Complete async programming module",
      "Build a capstone project",
    ],
    weeklyPlan: [
      { day: "Monday", time: "6:00 PM - 7:00 PM", topic: "Core concepts" },
      { day: "Wednesday", time: "6:00 PM - 7:00 PM", topic: "Async patterns" },
      { day: "Saturday", time: "10:00 AM - 12:00 PM", topic: "Project work" },
    ],
    recentActivity: [
      {
        title: "Completed a practice session",
        date: "Today",
        detail: "Functions, closures, and scope",
      },
      {
        title: "Reviewed course notes",
        date: "Yesterday",
        detail: "Modern JavaScript syntax",
      },
      {
        title: "Milestone completed",
        date: "Dec 2, 2026",
        detail: "Review JavaScript fundamentals",
      },
    ],
  },
  "goal-2": {
    description:
      "Improve clarity and confidence in spoken English through focused listening, vocabulary, and conversation practice.",
    focusAreas: ["Speaking", "Vocabulary", "Listening", "Pronunciation"],
    startDate: "Nov 10, 2026",
    weeklyHours: "3 hours",
    streak: "4 days",
    milestones: [
      "Build a daily vocabulary habit",
      "Practice clear pronunciation",
      "Complete listening exercises",
      "Present a short topic confidently",
    ],
    weeklyPlan: [
      { day: "Tuesday", time: "7:00 PM - 8:00 PM", topic: "Speaking practice" },
      { day: "Thursday", time: "7:00 PM - 8:00 PM", topic: "Listening drills" },
      { day: "Sunday", time: "11:00 AM - 12:00 PM", topic: "Review and recap" },
    ],
    recentActivity: [
      {
        title: "Practiced a speaking exercise",
        date: "Today",
        detail: "Daily conversation prompts",
      },
      {
        title: "Added new vocabulary",
        date: "Yesterday",
        detail: "12 words added to review list",
      },
      {
        title: "Completed a listening lesson",
        date: "Dec 1, 2026",
        detail: "Understanding different accents",
      },
    ],
  },
  "goal-3": {
    description:
      "Strengthen core mathematics skills with regular problem-solving practice and steady review of key concepts.",
    focusAreas: ["Algebra", "Problem solving", "Functions", "Exam review"],
    startDate: "Nov 5, 2026",
    weeklyHours: "5 hours",
    streak: "3 days",
    milestones: [
      "Review algebra foundations",
      "Solve linear equation sets",
      "Practice functions and graphs",
      "Complete a timed review test",
    ],
    weeklyPlan: [
      { day: "Monday", time: "5:00 PM - 6:00 PM", topic: "Algebra review" },
      { day: "Thursday", time: "5:00 PM - 6:00 PM", topic: "Functions" },
      { day: "Saturday", time: "2:00 PM - 5:00 PM", topic: "Practice problems" },
    ],
    recentActivity: [
      {
        title: "Solved a practice set",
        date: "Today",
        detail: "Linear equations",
      },
      {
        title: "Reviewed class notes",
        date: "Yesterday",
        detail: "Functions and graphs",
      },
      {
        title: "Completed a quiz",
        date: "Nov 30, 2026",
        detail: "Algebra foundations",
      },
    ],
  },
};

const DEFAULT_GOAL_CONTENT: GoalContent = {
  description:
    "Make steady progress toward this learning goal with focused study sessions and regular milestone reviews.",
  focusAreas: ["Core concepts", "Practice", "Review", "Final assessment"],
  startDate: "Nov 10, 2026",
  weeklyHours: "4 hours",
  streak: "2 days",
  milestones: [
    "Review the core concepts",
    "Complete guided practice",
    "Apply learning to a project",
    "Review and assess progress",
  ],
  weeklyPlan: [
    { day: "Monday", time: "6:00 PM - 7:00 PM", topic: "Concept review" },
    { day: "Wednesday", time: "6:00 PM - 7:00 PM", topic: "Guided practice" },
    { day: "Saturday", time: "10:00 AM - 12:00 PM", topic: "Weekly recap" },
  ],
  recentActivity: [
    {
      title: "Study session completed",
      date: "Today",
      detail: "Focused practice",
    },
    {
      title: "Goal progress updated",
      date: "Yesterday",
      detail: "Milestone review",
    },
    {
      title: "Weekly plan reviewed",
      date: "Dec 1, 2026",
      detail: "Study schedule",
    },
  ],
};

export default async function LearningPlanDetails({
  params,
  searchParams,
}: LearningGoalDetailsPageProps) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const title = query.title?.trim();
  const targetDate = query.targetDate?.trim();
  const progress = Number(query.progress);

  if (
    !id ||
    !title ||
    !targetDate ||
    query.progress === undefined ||
    query.progress.trim() === "" ||
    !Number.isFinite(progress) ||
    progress < 0 ||
    progress > 100
  ) {
    return (
      <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:py-8">
        <div className="mb-6">
          <OneByOneBack />
        </div>
        <section className="rounded-3xl border border-(--border-color) bg-(--card-bg) p-6 text-center shadow-sm sm:p-10">
          <h1 className="text-xl font-bold text-(--text-primary)">
            Goal details unavailable
          </h1>
          <p className="mt-2 text-sm text-(--text-secondary)">
            Return to your learning plan and open the goal from there.
          </p>
        </section>
      </main>
    );
  }

  const content = SAMPLE_GOAL_CONTENT[id] ?? DEFAULT_GOAL_CONTENT;
  const status =
    progress >= 100
      ? "Completed"
      : progress > 0
        ? "In progress"
        : "Not started";
  const completedMilestones = Math.floor(progress / 25);
  const nextMilestone =
    content.milestones[completedMilestones] ?? "All milestones completed";

  return (
    <main className="mx-auto w-full max-w-7xl space-y-5 px-4 py-6 sm:px-6 lg:space-y-6 lg:py-8">
      <OneByOneBack />

      <section className="overflow-hidden rounded-3xl border border-(--border-color) bg-(--card-bg) shadow-sm">
        <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_16rem] lg:items-center lg:p-8">
          <div className="min-w-0">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-(--accent-soft) px-3 py-1 text-xs font-semibold text-(--accent-color)">
                  <Target className="h-3.5 w-3.5" />
                  Learning goal
                </span>
                <span className="rounded-full border border-(--border-color) px-3 py-1 text-xs font-medium text-(--text-secondary)">
                  {status}
                </span>
              </div>
              <LearningPlanGoalDetailsActions
                goalId={id}
                title={title}
                targetDate={targetDate}
                progress={progress}
              />
            </div>
            <h1 className="break-breake-word text-2xl font-extrabold tracking-tight text-(--text-primary) sm:text-3xl lg:text-4xl">
              {title}
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-(--text-secondary) sm:text-base">
              {content.description}
            </p>
          </div>

          <div className="flex items-center gap-4 rounded-2xl bg-(--accent-soft) p-4 sm:p-5 lg:flex-col lg:justify-center lg:text-center">
            <div
              className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full p-2"
              style={{
                background: `conic-gradient(var(--accent-color) ${progress * 3.6}deg, color-mix(in srgb, var(--accent-color) 18%, transparent) 0deg)`,
              }}
            >
              <div className="flex h-full w-full items-center justify-center rounded-full bg-(--card-bg)">
                <span className="text-xl font-extrabold text-(--text-primary)">
                  {progress}%
                </span>
              </div>
            </div>
            <div>
              <p className="text-sm font-bold text-(--text-primary)">
                Overall progress
              </p>
              <p className="mt-1 text-xs text-(--text-secondary)">
                {completedMilestones} of 4 milestones complete
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 divide-y divide-(--border-color) border-t border-(--border-color) sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="flex items-center gap-3 px-5 py-4 sm:px-7">
            <CalendarDays className="h-5 w-5 shrink-0 text-(--accent-color)" />
            <div>
              <p className="text-xs text-(--text-secondary)">Target date</p>
              <p className="mt-0.5 text-sm font-bold text-(--text-primary)">
                {targetDate}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 px-5 py-4 sm:px-7">
            <Clock3 className="h-5 w-5 shrink-0 text-(--accent-color)" />
            <div>
              <p className="text-xs text-(--text-secondary)">Weekly commitment</p>
              <p className="mt-0.5 text-sm font-bold text-(--text-primary)">
                {content.weeklyHours}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 px-5 py-4 sm:px-7">
            <Flame className="h-5 w-5 shrink-0 text-(--accent-color)" />
            <div>
              <p className="text-xs text-(--text-secondary)">Current streak</p>
              <p className="mt-0.5 text-sm font-bold text-(--text-primary)">
                {content.streak}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-6">
        <div className="space-y-5 lg:col-span-8 lg:space-y-6">
          <section className="rounded-2xl border border-(--border-color) bg-(--card-bg) p-5 shadow-sm sm:p-6">
            <div className="mb-4 flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-(--accent-color)" />
              <h2 className="text-lg font-bold text-(--text-primary)">
                Goal overview
              </h2>
            </div>
            <p className="text-sm leading-6 text-(--text-secondary)">
              {content.description} This plan is designed to help you stay
              consistent, track your progress, and turn each study session into
              measurable improvement.
            </p>
            <div className="mt-5">
              <h3 className="text-sm font-bold text-(--text-primary)">
                Focus areas
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {content.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-(--border-color) bg-(--page-bg) px-3 py-1.5 text-xs font-semibold text-(--text-primary)"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-(--border-color) bg-(--card-bg) p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-(--accent-color)" />
                <h2 className="text-lg font-bold text-(--text-primary)">
                  Milestones
                </h2>
              </div>
              <span className="text-xs font-medium text-(--text-secondary)">
                {completedMilestones}/4 complete
              </span>
            </div>
            <ol className="space-y-4">
              {content.milestones.map((milestone, index) => {
                const completed = index < completedMilestones;
                const active =
                  !completed &&
                  index === completedMilestones &&
                  progress < 100;

                return (
                  <li key={milestone} className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                        completed
                          ? "bg-(--accent-color) text-white"
                          : active
                            ? "bg-(--accent-soft) text-(--accent-color)"
                            : "border border-(--border-color) text-(--text-secondary)"
                      }`}
                    >
                      {completed ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <span className="text-xs font-bold">{index + 1}</span>
                      )}
                    </span>
                    <div className="min-w-0 flex-1 border-b border-(--border-color) pb-3 last:border-0 last:pb-0">
                      <p className="text-sm font-semibold text-(--text-primary)">
                        {milestone}
                      </p>
                      <p className="mt-1 text-xs text-(--text-secondary)">
                        {completed
                          ? "Completed"
                          : active
                            ? "Currently in progress"
                            : "Up next"}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>

          <section className="rounded-2xl border border-(--border-color) bg-(--card-bg) p-5 shadow-sm sm:p-6">
            <div className="mb-4 flex items-center gap-2">
              <CalendarDays className="h-5 w-5 text-(--accent-color)" />
              <h2 className="text-lg font-bold text-(--text-primary)">
                Weekly study plan
              </h2>
            </div>
            <div className="divide-y divide-(--border-color)">
              {content.weeklyPlan.map((session) => (
                <div
                  key={`${session.day}-${session.time}`}
                  className="flex flex-wrap items-center justify-between gap-2 py-3 first:pt-0 last:pb-0"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-(--accent-soft) text-(--accent-color)">
                      <BookOpen className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-(--text-primary)">
                        {session.topic}
                      </p>
                      <p className="mt-0.5 text-xs text-(--text-secondary)">
                        {session.day}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-(--text-secondary)">
                    {session.time}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-5 lg:col-span-4 lg:space-y-6">
          <section className="rounded-2xl border border-(--border-color) bg-(--card-bg) p-5 shadow-sm sm:p-6">
            <div className="mb-4 flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-(--accent-color)" />
              <h2 className="text-base font-bold text-(--text-primary)">
                Progress snapshot
              </h2>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-(--text-secondary)">Status</span>
                <span className="font-semibold text-(--text-primary)">
                  {status}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-(--text-secondary)">Started</span>
                <span className="font-semibold text-(--text-primary)">
                  {content.startDate}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-(--text-secondary)">Completed</span>
                <span className="font-semibold text-(--text-primary)">
                  {completedMilestones} of 4 milestones
                </span>
              </div>
            </div>
            <div className="mt-5 rounded-xl bg-(--accent-soft) p-3.5">
              <p className="text-xs font-bold text-(--text-primary)">
                Next milestone
              </p>
              <p className="mt-1 text-sm text-(--text-secondary)">
                {nextMilestone}
              </p>
            </div>
          </section>

          <section className="rounded-2xl border border-(--border-color) bg-(--card-bg) p-5 shadow-sm sm:p-6">
            <div className="mb-4 flex items-center gap-2">
              <CircleDashed className="h-5 w-5 text-(--accent-color)" />
              <h2 className="text-base font-bold text-(--text-primary)">
                Recent activity
              </h2>
            </div>
            <ol className="space-y-4">
              {content.recentActivity.map((activity) => (
                <li
                  key={`${activity.title}-${activity.date}`}
                  className="flex gap-3"
                >
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-(--accent-color)" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-(--text-primary)">
                      {activity.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-5 text-(--text-secondary)">
                      {activity.detail}
                    </p>
                    <p className="mt-1 text-[11px] font-medium text-(--accent-color)">
                      {activity.date}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </aside>
      </div>
    </main>
  );
}
