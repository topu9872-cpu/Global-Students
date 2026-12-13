import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const StoragePage = LazyLoader(() => import("@/ADMINDASHBOARD/storage.main"));

const Page = () => {
  return (
    <div>
      <StoragePage />
    </div>
  );
};

export default Page;
