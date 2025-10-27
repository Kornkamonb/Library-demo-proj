// const STORAGE_KEY = "drawerCollapsed";

// const LayoutDrawer = () => {
//   const navigate = useNavigate();
//   const [collapsed, setCollapsed] = useLocalStorage<boolean>(STORAGE_KEY, true);

//   const handleLogout = () => {
//     // TODO: ลบ token/clear storage ตามระบบของคุณ
//     navigate("/login");
//   };

//   return (
//     <div className="min-h-screen bg-base-200 text-base-content">
//       <Navbar
//         collapsed={collapsed}
//         onToggleSidebar={() => setCollapsed((v) => !v)}
//         onLogout={handleLogout}
//       />

//       <div className="flex">
//         <Sidebar collapsed={collapsed} onLogout={handleLogout} />
//         <main className="flex-1 min-w-0">
//           <div className="p-3 lg:p-6">
//             <Outlet />
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// };

// export default LayoutDrawer;
import { Outlet, useNavigate } from "react-router-dom";
import Navbar from "./LayoutDrawer/Navbar";
import Sidebar from "./LayoutDrawer/Sidebar";
import { useLocalStorage } from "./LayoutDrawer/useLocalStorage";
// import Buttonmode from "../ThemeSwitcher";

const STORAGE_KEY = "drawerCollapsed";
const railPxCollapsed = 72;
const railPxExpanded = 256;

const LayoutDrawer = () => {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useLocalStorage<boolean>(STORAGE_KEY, true);
  const BASE = "/template-typescript";
  const handleLogout = () => {
    // TODO: clear token/localStorage ตามระบบจริง
    navigate(BASE);
  };

  // ความกว้างของราง (สำหรับ spacer)
  const railW = collapsed ? railPxCollapsed : railPxExpanded;

  return (
    <div className="min-h-screen bg-base-200 text-base-content">
      <Navbar
        collapsed={collapsed}
        onToggleSidebar={() => setCollapsed((v) => !v)}
        onLogout={handleLogout}
      />

      {/* บอดี้ต้องสูงอย่างน้อยเท่า viewport-Navbar เพื่อไม่ให้หดตามคอนเทนต์ */}
      <div
        className="flex"
        style={{ minHeight: "calc(100dvh - var(--navbar-h))" }}
      >
        {/* Sidebar แบบ fixed + spacer กันพื้นที่ */}
        <Sidebar collapsed={collapsed} onLogout={handleLogout} />
        <div
          className="hidden lg:block shrink-0"
          aria-hidden
          style={{ width: railW }}
        />

        {/* Main content อิสระจาก sidebar แล้ว */}
        <main className="flex-1 min-w-0">
          <div className="p-3 lg:p-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default LayoutDrawer;
