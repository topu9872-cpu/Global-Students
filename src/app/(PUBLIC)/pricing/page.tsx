import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const PricingPage = LazyLoader(
  () => import("@/COMPONENTS/Pricing&Resources/PricingPage"),
);

const Page = () => {
  return <PricingPage />;
};

export default Page;
