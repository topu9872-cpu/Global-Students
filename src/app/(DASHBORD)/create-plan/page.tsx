import CreateStudyPlanWizard from "@/DASHBOARDCOMPONENTS/Create-Plan.Main";
import type { PlanEditGoal } from "@/DASHBOARDCOMPONENTS/Dashboard_Types.ts/CreatePlan";

type CreatePlanPageProps = {
  searchParams: Promise<{
    mode?: string;
    id?: string;
    title?: string;
    targetDate?: string;
    progress?: string;
  }>;
};

const Page = async ({ searchParams }: CreatePlanPageProps) => {
  const query = await searchParams;
  const progress = Number(query.progress);
  const editGoal: PlanEditGoal | null =
    query.mode === "edit" &&
    query.id &&
    query.title?.trim() &&
    query.targetDate?.trim() &&
    query.progress?.trim() &&
    Number.isFinite(progress) &&
    progress >= 0 &&
    progress <= 100
      ? {
          id: query.id,
          title: query.title,
          targetDate: query.targetDate,
          progress,
        }
      : null;

  return (
    <div>
      <CreateStudyPlanWizard editGoal={editGoal} />
    </div>
  );
};

export default Page;