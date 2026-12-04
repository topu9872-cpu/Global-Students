"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import { startFocusTimerRuntime } from "./FocusTimer.Store";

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

  useEffect(() => startFocusTimerRuntime(), []);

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
