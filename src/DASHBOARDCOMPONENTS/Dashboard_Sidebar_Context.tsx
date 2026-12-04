"use client";

import {
  createContext,
  useContext,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";

type DashboardSidebarContextValue = {
  isMobileSidebarOpen: boolean;
  setIsMobileSidebarOpen: Dispatch<SetStateAction<boolean>>;
};

const DashboardSidebarContext =
  createContext<DashboardSidebarContextValue | null>(null);

export const DashboardSidebarProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <DashboardSidebarContext.Provider
      value={{ isMobileSidebarOpen, setIsMobileSidebarOpen }}
    >
      {children}
    </DashboardSidebarContext.Provider>
  );
};

export const useDashboardSidebar = () => {
  const context = useContext(DashboardSidebarContext);
  if (!context) {
    throw new Error(
      "useDashboardSidebar must be used within DashboardSidebarProvider",
    );
  }

  return context;
};

export const useOptionalDashboardSidebar = () => {
  return useContext(DashboardSidebarContext);
};
