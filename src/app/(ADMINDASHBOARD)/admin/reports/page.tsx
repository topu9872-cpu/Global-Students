import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const ReportsPage = LazyLoader(() => import("@/ADMINDASHBOARD/reports.main"));

const Page = () => {
  return (
    <div>
      <ReportsPage />
    </div>
  );
};

export default Page;
