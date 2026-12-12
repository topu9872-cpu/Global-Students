import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const InstitutionDetailsForm = LazyLoader(
  () => import("@/COMPONENTS/UI/InstitutionDetailsForm"),
);

const Page = () => {
  return (
    <div>
      <InstitutionDetailsForm />
    </div>
  );
};

export default Page;
