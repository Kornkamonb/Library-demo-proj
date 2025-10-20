// routes/config.tsx
import React from "react";

const Joblist = React.lazy(() => import("@/pages/Dashboard/main/main"));

export const BASE = "/smart-qa-claim";

export type AppRoute = {
  path: string;
  element: React.ReactNode;
  label?: string;
  Title?: string;
};

export const routes: AppRoute[] = [
  {
    path: `${BASE}/job-list`,
    element: <Joblist />,
    label: "Joblist",
    Title: "Joblist",
  },
];
