import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const SubscriptionsManagementMain = LazyLoader(
  () => import("@/ADMINDASHBOARD/subscriptions.main"),
);
const Page = () => {
  return (
    <div>
      <SubscriptionsManagementMain />
    </div>
  );
};

export default Page;
