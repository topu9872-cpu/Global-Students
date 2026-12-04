import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";
import OneByOneBack from "@/COMPONENTS/Shere/One_by_one_back";
const LearningPlannerPage = LazyLoader(
  () => import("@/DASHBOARDCOMPONENTS/Learning-Plan.main"),
);

const Page = () => {
  return (
    <div className="min-h-screen bg-(--page-bg) text-(--text-primary)">
      <LearningPlannerPage backButton={<OneByOneBack />} />
    </div>
  );
};

export default Page;
