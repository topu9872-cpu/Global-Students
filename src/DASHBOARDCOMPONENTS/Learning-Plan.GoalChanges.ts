export type LearningGoalUpdate = {
  title: string;
  targetDate: string;
  progress: number;
};

export type LearningGoalChange = {
  id: string;
  update: LearningGoalUpdate | null;
  deleted: boolean;
};

const UPDATE_KEY_PREFIX = "learning-plan.goal-update.";
const DELETED_KEY_PREFIX = "learning-plan.goal-deleted.";
const CHANGE_EVENT = "learning-plan-goal-change";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isGoalUpdate(value: unknown): value is LearningGoalUpdate {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.title === "string" &&
    typeof value.targetDate === "string" &&
    typeof value.progress === "number" &&
    Number.isFinite(value.progress) &&
    value.progress >= 0 &&
    value.progress <= 100
  );
}

export function subscribeToLearningGoalChanges(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  return () => window.removeEventListener(CHANGE_EVENT, callback);
}

export function getLearningGoalChangesSnapshot(goalIds: string[]) {
  return JSON.stringify(
    goalIds.map((id) => ({
      id,
      update: readLearningGoalUpdate(id),
      deleted: isLearningGoalDeleted(id),
    })),
  );
}

export function parseLearningGoalChangesSnapshot(
  snapshot: string,
): LearningGoalChange[] {
  const parsed: unknown = JSON.parse(snapshot);
  if (!Array.isArray(parsed)) {
    throw new Error("Saved learning goal changes have invalid data.");
  }

  return parsed.map((item): LearningGoalChange => {
    if (
      !isRecord(item) ||
      typeof item.id !== "string" ||
      typeof item.deleted !== "boolean" ||
      (item.update !== null && !isGoalUpdate(item.update))
    ) {
      throw new Error("Saved learning goal changes have invalid data.");
    }

    return {
      id: item.id,
      update: item.update,
      deleted: item.deleted,
    };
  });
}

function notifyLearningGoalChange() {
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function readLearningGoalUpdate(
  goalId: string,
): LearningGoalUpdate | null {
  const value = sessionStorage.getItem(`${UPDATE_KEY_PREFIX}${goalId}`);
  if (value === null) return null;

  const update: unknown = JSON.parse(value);
  if (!isGoalUpdate(update)) {
    throw new Error(`Saved learning goal "${goalId}" has invalid data.`);
  }

  return update;
}

export function saveLearningGoalUpdate(
  goalId: string,
  update: LearningGoalUpdate,
) {
  sessionStorage.setItem(
    `${UPDATE_KEY_PREFIX}${goalId}`,
    JSON.stringify(update),
  );
  notifyLearningGoalChange();
}

export function deleteLearningGoal(goalId: string) {
  sessionStorage.setItem(`${DELETED_KEY_PREFIX}${goalId}`, "true");
  notifyLearningGoalChange();
}

export function isLearningGoalDeleted(goalId: string) {
  return sessionStorage.getItem(`${DELETED_KEY_PREFIX}${goalId}`) === "true";
}
