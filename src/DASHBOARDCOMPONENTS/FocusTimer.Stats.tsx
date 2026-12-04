import type { FocusTimerTotals } from "./Dashboard_Types.ts/FocusTimer";

export const formatStudyTime = (seconds: number) => {
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  if (hours > 0) return `${hours}h ${remainingMinutes}m`;
  return `${remainingMinutes}m`;
};

export const FocusTimerSummary = ({
  stats,
  todayKey,
}: {
  stats: FocusTimerTotals;
  todayKey: string;
}) => (
  <div
    role="group"
    aria-label="Study time summary"
    className="flex flex-wrap items-center gap-x-5 gap-y-3"
  >
    <div className="min-w-20 flex-1">
      <p className="text-xs text-(--text-secondary)">Focus today</p>
      <p className="mt-1 font-bold">
        {formatStudyTime(stats.dailyFocusSeconds[todayKey] ?? 0)}
      </p>
    </div>
    <div className="min-w-20 flex-1">
      <p className="text-xs text-(--text-secondary)">Break time</p>
      <p className="mt-1 font-bold">
        {formatStudyTime(stats.dailyBreakSeconds[todayKey] ?? 0)}
      </p>
    </div>
    <div className="min-w-20 flex-1">
      <p className="text-xs text-(--text-secondary)">Sessions done</p>
      <p className="mt-1 font-bold">{stats.completedFocusSessions}</p>
    </div>
  </div>
);

interface FocusStat {
  id: string;
  label: string;
  seconds: number;
}

const FocusStatList = ({
  title,
  emptyMessage,
  items,
}: {
  title: string;
  emptyMessage: string;
  items: FocusStat[];
}) => (
  <div>
    <h3 className="mb-2 text-xs font-bold text-(--text-secondary)">{title}</h3>
    {items.length ? (
      <ul className="space-y-1.5">
        {items.map((item) => (
          <li
            key={item.id}
            className="flex justify-between gap-3 text-xs"
          >
            <span className="truncate">{item.label}</span>
            <span className="shrink-0 text-(--text-secondary)">
              {formatStudyTime(item.seconds)}
            </span>
          </li>
        ))}
      </ul>
    ) : (
      <p className="text-xs text-(--text-secondary)">{emptyMessage}</p>
    )}
  </div>
);

export const FocusTimerBreakdown = ({ stats }: { stats: FocusTimerTotals }) => {
  return (
    <div className="grid gap-4 border-t border-(--border-color) pt-4 sm:grid-cols-2">
      <FocusStatList
        title="Focus time by subject"
        emptyMessage="Focus time will appear here as you study."
        items={Object.values(stats.focusBySubject)
          .sort((first, second) => second.seconds - first.seconds)
          .slice(0, 5)
          .map(({ label, seconds }) => ({ id: label, label, seconds }))}
      />
      <FocusStatList
        title="Focus time by task"
        emptyMessage="Task time will appear here as you study."
        items={Object.values(stats.focusByTask)
          .sort((first, second) => second.seconds - first.seconds)
          .slice(0, 5)
          .map(({ taskId, label, seconds }) => ({
            id: taskId,
            label,
            seconds,
          }))}
      />
    </div>
  );
};
