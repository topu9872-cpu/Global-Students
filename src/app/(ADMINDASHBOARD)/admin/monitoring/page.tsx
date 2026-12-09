import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const MonitoringPage = LazyLoader(
  () => import("@/ADMINDASHBOARD/monitoring.main"),
);
const user = {
  role: "admin",
};
const Page = () => {
  return <div>{user.role === "admin" && <MonitoringPage />}</div>;
};

export default Page;
