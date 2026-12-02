import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const ResourcesPage = LazyLoader(
  () => import("@/COMPONENTS/Pricing&Resources/ResourcesPage"),
);

const Page = () => {
  return <ResourcesPage />;
};

export default Page;
