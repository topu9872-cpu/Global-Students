import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const CoursePlayerPage = LazyLoader(
  () => import("@/DASHBOARDCOMPONENTS/MyClasses.DetailsMain"),
);

const Page = () => {
  return (
    <div>
      <CoursePlayerPage />
    </div>
  );
};

export default Page;
