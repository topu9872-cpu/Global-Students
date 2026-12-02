import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const AcademicPageContent = LazyLoader(
  () => import("@/PROFILE_COMPONENTS/academic.AcademicPage"),
);

const Page = () => {
  return <AcademicPageContent />;
};

export default Page;
