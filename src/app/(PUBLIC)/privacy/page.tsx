import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const PrivacyPage = LazyLoader(
  () => import("@/COMPONENTS/Support/PrivacyPage"),
);
const Page = () => {
  return (
    <div>
      <PrivacyPage />
    </div>
  );
};

export default Page;
