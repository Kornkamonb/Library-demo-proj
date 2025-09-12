import React, { Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "@/components/Layout/Layout";
import Loading from "@/components/Loading";
import { routes, BASE } from "./config";

const AppRoutes: React.FC = () => {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path={BASE} element={<Layout />}>
          <Route
            index
            element={<Navigate to={`${BASE}/homepage-static`} replace />}
          />

          {routes.map((r) => (
            <Route key={r.path} path={r.path} element={r.element} />
          ))}

          {/* ภายใน base */}
          <Route
            path="*"
            element={<Navigate to={`${BASE}/homepage-static`} replace />}
          />
        </Route>

        {/* นอก base */}
        <Route path="*" element={<Navigate to={BASE} replace />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
