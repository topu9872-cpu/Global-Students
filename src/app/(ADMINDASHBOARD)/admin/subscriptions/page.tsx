// import { user } from "@/ADMINDASHBOARD/Sidebar";
import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const SubscriptionsPage = LazyLoader(
  () => import("@/ADMINDASHBOARD/subscriptions.main"),
);


const Page = () => {
 const user={
  role:'admin'
 }
return (
   <div>
      {user.role === "admin" ? (
        <SubscriptionsPage />
      ) : (
        <p>Access denied</p>
      )}
    </div>
);
};

export default Page;
