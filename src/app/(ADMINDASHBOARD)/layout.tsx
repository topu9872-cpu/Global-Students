import { Sidebar } from "@/ADMINDASHBOARD/Sidebar";
import DashboardNavBar from "@/COMPONENTS/Shere/dashboardNavBar";
import { DashboardSidebarProvider } from "@/DASHBOARDCOMPONENTS/Dashboard_Sidebar_Context";
import { ReactNode } from "react";

const AdminLayout = ({ children }: { children: ReactNode }) => {


  return (
    <DashboardSidebarProvider>
      <div>
        <DashboardNavBar />
         <Sidebar
       
      />
        {children}
      </div>
    </DashboardSidebarProvider>
  );
};

export default AdminLayout;