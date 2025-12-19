// routes/config.tsx
import React from "react";

const Joblist_Y = React.lazy(() => import("@/pages/JobList_Y/main/main"));
const Joblist_ALL = React.lazy(
  () => import("@/pages/Info/JobList_ALL/main/main")
);

const Finish = React.lazy(() => import("@/pages/Info/Finish/main/main"));
export const BASE = "/smart-qa-claim";

export type AppRoute = {
  path: string;
  element: React.ReactNode;
  label?: string;
  Title?: string;
  group: "job" | "info";
};

export const routes: AppRoute[] = [
  {
    path: `${BASE}/job-list`,
    element: <Joblist_Y />,
    label: "Claim info",
    Title: "Claim info",
    group: "job",
  },
  {
    path: `${BASE}/info/job-list`,
    element: <Joblist_ALL />,
    label: "Claim info (All)",
    Title: "Claim info (All)",
    group: "info",
  },
  {
    path: `${BASE}/info/finish`,
    element: <Finish />,
    label: "Finish",
    Title: "Finish",
    group: "info",
  },
];
