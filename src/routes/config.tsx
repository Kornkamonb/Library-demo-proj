// routes/config.tsx
import React from "react";

const Home = React.lazy(() => import("@/pages/Homepage/main/Homepage.Static"));
const HomeNAll = React.lazy(
  () => import("@/pages/Homepage/main/Homepage.Dynamic")
);
const HomeAll = React.lazy(
  () => import("@/pages/Homepage/main/Homepage.Dynamic.all")
);
export const BASE = "/template-typescript";

export type AppRoute = {
  path: string;
  element: React.ReactNode;
  label?: string;
  Title?: string;
};

export const routes: AppRoute[] = [
  {
    path: `${BASE}/homepage-static`,
    element: <Home />,
    label: "Template static",
    Title: "Template static ✅",
  },
  {
    path: `${BASE}/homepage-dynamic-all`,
    element: <HomeAll />,
    label: "Template dynamic-all",
    Title: "Template dynamic-all ✅",
  },
  {
    path: `${BASE}/homepage-dynamic`,
    element: <HomeNAll />,
    label: "Template dynamic",
    Title: "Template dynamic ✅",
  },
];
