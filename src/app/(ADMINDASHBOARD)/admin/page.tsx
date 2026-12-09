import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const AdminDashboard = LazyLoader(
  () => import("@/ADMINDASHBOARD/dashboard.main"),
);

const AdminPage = () => {
  return (
    <div>
      <AdminDashboard />
    </div>
  );
};

export default AdminPage;
