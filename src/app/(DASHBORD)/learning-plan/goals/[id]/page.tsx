import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";
import type { LearningGoalDetailsPageProps } from "@/DASHBOARDCOMPONENTS/Dashboard_Types.ts/Plan.Details";

const LearningPlanDetails = LazyLoader(() =>
  import("@/DASHBOARDCOMPONENTS/Learning-Plan.GoalDetails"),
);

const Page = ({ params, searchParams }: LearningGoalDetailsPageProps) => {
  return (
    <div className="min-h-screen bg-(--page-bg) text-(--text-primary)">
      <LearningPlanDetails params={params} searchParams={searchParams} />
    </div>
  );
};

export default Page;