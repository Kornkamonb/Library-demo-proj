import { routes } from "@/routes/config";
import SidebarItem from "./SidebarItem";

type Props = {
  collapsed: boolean;
  onLogout?: () => void;
};

const railPxCollapsed = 72; // 72px
const railPxExpanded = 256; // 16rem

const Sidebar = ({ collapsed, onLogout }: Props) => {
  const railW = collapsed ? railPxCollapsed : railPxExpanded;

  return (
    /* ใช้ fixed แทน sticky และกำหนดกรอบเอง */
    <aside
      className="hidden lg:flex fixed left-0 bg-base-100 border-r border-base-300 z-30"
      style={{
        // top: "var(--navbar-h)", // อยู่ใต้ navbar
        // height: `calc(100dvh - var(--navbar-h))`,
        width: railW,
        height: "100%",
        top: `0`,
      }}
    >
      <div className="flex flex-col w-full h-full">
        {/* Brand */}
        <div className="h-14 hidden lg:flex items-center justify-center border-b border-base-300 mt-15">
          <div className="text-sm opacity-70 px-3 truncate">
            {collapsed ? "⚙️" : "SMART-FACTORY"}
          </div>
        </div>

        {/* Navigation from routes */}
        <nav className="flex-1 overflow-y-auto py-2">
          <ul className="menu px-2 w-full space-y-2">
            {routes.map((r) => (
              <SidebarItem
                key={r.path}
                to={r.path}
                label={r.label || ""}
                collapsed={collapsed}
              />
            ))}
          </ul>
        </nav>

        {/* Bottom */}
        <div className="border-t border-base-300 p-2">
          <button
            className="btn btn-ghost btn-sm w-full justify-start"
            onClick={onLogout}
            title={collapsed ? "HOME" : undefined}
            aria-label="Logout"
          >
            <span className="size-5">↪</span>
            {!collapsed && <span>HOME</span>}
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
