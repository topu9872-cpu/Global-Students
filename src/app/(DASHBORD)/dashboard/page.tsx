import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const DashboardMain = LazyLoader(
  () => import("@/(DASHBOARDCOMPONENTS/dashbord.main"),
);

const page = () => {
  return (
    <>
      <DashboardMain />
    </>
  );
};

export default page;
