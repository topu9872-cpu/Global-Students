import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const UsersPage = LazyLoader(() => import("@/ADMINDASHBOARD/users.main"));

const Page = () => {
  return (
    <div>
      <UsersPage />
    </div>
  );
};

export default Page;
