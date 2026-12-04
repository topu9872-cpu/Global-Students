import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const LearningHoursDashboard = LazyLoader(
  () => import("@/DASHBOARDCOMPONENTS/Learning-Hours.main"),
);

const Page = () => {
  return (
    <div>
      <LearningHoursDashboard />
    </div>
  );
};

export default Page;
