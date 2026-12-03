import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const MyClassesPage = LazyLoader(
  () => import("@/DASHBOARDCOMPONENTS/MyClasses.Main"),
);

const Page = () => {
  return (
    <div>
      <MyClassesPage />
    </div>
  );
};

export default Page;
