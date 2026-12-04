import LearningPlannerPage from "@/DASHBOARDCOMPONENTS/Learning-Plan.main";
import OneByOneBack from "@/COMPONENTS/Shere/One_by_one_back";

const Page = () => {
  return (
    <div className="min-h-screen bg-(--page-bg) text-(--text-primary)">
      <LearningPlannerPage backButton={<OneByOneBack />} />
    </div>
  );
};

export default Page;