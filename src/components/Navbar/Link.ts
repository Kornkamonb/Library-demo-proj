// import รูปภาพ (ใช้การ import แบบที่ถูกต้องใน React/TypeScript)

// import FinishIcon from "@/../public/icon/check.png";
import JobListIcon from "@/../public/icon/to-do-list.png";
import InfoIcon from "@/../public/icon/information.png";

import { routes as routesDynamic } from "@/routes/config";

// การกำหนดประเภท (Type) สำหรับข้อมูล
interface SubPath {
  path: string;
  element: React.ReactNode;
  label?: string;
}

interface Link {
  Title: string;
  Iconsmain: string; // ใช้เป็น string สำหรับเส้นทางของภาพ
  SubPath: SubPath[]; // อ้างอิง SubPath
}

// Component ที่ใช้กำหนดข้อมูล Link
export const Link = () => {
  const jobRoutes = routesDynamic.filter((r) => r.group === "job");
  const infoRoutes = routesDynamic.filter((r) => r.group === "info");

  const Grp1: Link = {
    Title: "Job List",
    Iconsmain: JobListIcon, // ใช้การ import รูปภาพที่ถูกต้อง
    SubPath: jobRoutes,
  };

  const Grp2: Link = {
    Title: "Info",
    Iconsmain: InfoIcon, // ใช้การ import รูปภาพที่ถูกต้อง
    SubPath: infoRoutes,
  };

  return { Grp1, Grp2 };
};
