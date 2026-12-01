import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const ResourcesPage = LazyLoader(
  () => import("@/COMPONENTS/Pricing&Resources/ResourcesPage"),
);

export default function Page() {
  return <ResourcesPage />;
}
