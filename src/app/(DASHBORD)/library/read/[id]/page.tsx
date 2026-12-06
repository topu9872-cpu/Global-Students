import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const FullPageReader = LazyLoader(
  () => import("@/DASHBOARDCOMPONENTS/Library.ReadMain"),
);

const Page = () => {
  return (
    <div>
      <FullPageReader />
    </div>
  );
};

export default Page;
