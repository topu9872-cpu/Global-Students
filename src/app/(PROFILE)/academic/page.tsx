import { LazyLoader } from "@/COMPONENTS/LazyLoder";

const AcademicPageContent = LazyLoader(
  () => import("@/PROFILE_COMPONENTS/academic.AcademicPage"),
);

export default function Page() {
  return <AcademicPageContent />;
}
