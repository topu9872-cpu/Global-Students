
import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";
import { DashboardSidebarProvider } from "@/DASHBOARDCOMPONENTS/Dashboard_Sidebar_Context";
import type { ReactNode } from 'react';

const DashboardNavBar = LazyLoader(
  () => import("@/COMPONENTS/Shere/dashboardNavBar"),
  { minHeight: "min-h-16", label: "Loading dashboard navigation" },
);

const DashboardLayout = ({ children }: { children: ReactNode }) => {
  return (
    <DashboardSidebarProvider>
      <div>
        <DashboardNavBar />
        {children}
      </div>
    </DashboardSidebarProvider>
  );
};

export default DashboardLayout;
