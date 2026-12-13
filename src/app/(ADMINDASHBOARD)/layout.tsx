import type { ReactNode } from "react";
import { Sidebar } from "@/ADMINDASHBOARD/Sidebar";
import DashboardNavBar from "@/COMPONENTS/Shere/dashboardNavBar";
import { DashboardSidebarProvider } from "@/DASHBOARDCOMPONENTS/Dashboard_Sidebar_Context";

const AdminLayout = ({ children }: { children: ReactNode }) => {
  return (
    <DashboardSidebarProvider>
      <div className="min-h-screen bg-slate-50 text-slate-900">
        {/* Sticky Top Navbar */}
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
          <DashboardNavBar />
        </header>

        {/* Mobile Drawer Triggered by DashboardSidebarProvider (no <aside> wrapper) */}
        <div className="lg:hidden">
          <Sidebar />
        </div>

        <div className="flex min-h-[calc(100vh-4rem)]">
          {/* Desktop Sidebar Rail Only */}
          <aside className="hidden lg:block lg:w-64 lg:shrink-0">
            <Sidebar />
          </aside>

          {/* Main Responsive Content Area */}
          <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
            <div className="mx-auto w-full max-w-7xl">{children}</div>
          </main>
        </div>
      </div>
    </DashboardSidebarProvider>
  );
};

export default AdminLayout;