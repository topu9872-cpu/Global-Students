import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const AcademicPageContent = LazyLoader(
  () => import("@/PROFILE_COMPONENTS/academic.AcademicPage"),
);

export default function Page() {
  return <AcademicPageContent />;
}
