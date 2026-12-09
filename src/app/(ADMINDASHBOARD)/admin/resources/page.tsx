import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const ResourcesPage = LazyLoader(
  () => import("@/ADMINDASHBOARD/resources.main"),
);

const Page = () => {
  return (
    <div>
      <ResourcesPage />
    </div>
  );
};

export default Page;
