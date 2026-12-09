import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const InstitutionsPage = LazyLoader(
  () => import("@/ADMINDASHBOARD/institutions.main"),
);

const Page = () => {
  return (
    <div>
      <InstitutionsPage />
    </div>
  );
};

export default Page;
