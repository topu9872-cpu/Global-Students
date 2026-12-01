import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const PricingPage = LazyLoader(
  () => import("@/COMPONENTS/Pricing&Resources/PricingPage"),
);

export default function Page() {
  return <PricingPage />;
}
