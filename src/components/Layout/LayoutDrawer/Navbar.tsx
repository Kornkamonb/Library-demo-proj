import { useEffect, useMemo, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { PanelLeftClose, PanelLeftOpen, Bell, LogOut } from "lucide-react";
import { routes } from "@/routes/config";
import Buttonmode from "../../ThemeSwitcher";

type Props = {
  collapsed: boolean;
  onToggleSidebar: () => void;
  onLogout?: () => void;
};

const Navbar = ({ collapsed, onToggleSidebar, onLogout }: Props) => {
  const { pathname } = useLocation();
  const [elevate, setElevate] = useState(false);

  useEffect(() => {
    const onScroll = () => setElevate(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const title = useMemo(() => {
    const match =
      routes.find((r) => r.path === pathname) ??
      routes.find((r) => pathname.startsWith(r.path));
    return match?.Title ?? "App";
  }, [pathname]);

  return (
    <header
      className={[
        "sticky top-0 z-40 bg-base-100/80 backdrop-blur border-b border-base-300",
        elevate ? "shadow-sm" : "",
      ].join(" ")}
      style={{ height: "var(--navbar-h)" }}
    >
      <div className="flex items-center gap-2 h-14 px-3">
        {/* Toggle (Desktop) */}
        <button
          className="btn btn-ghost btn-sm px-2 hidden lg:inline-flex"
          onClick={onToggleSidebar}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={collapsed ? "Expand" : "Collapse"}
        >
          {collapsed ? (
            <PanelLeftOpen className="size-5" />
          ) : (
            <PanelLeftClose className="size-5" />
          )}
        </button>

        {/* Mobile Menu */}
        <details className="dropdown lg:hidden">
          <summary className="btn btn-ghost btn-sm px-2">
            <PanelLeftOpen className="size-5" />
          </summary>
          <ul className="menu dropdown-content mt-2 p-2 shadow bg-base-100 rounded-box w-56">
            {routes.map((r) => (
              <li key={r.path}>
                <NavLink to={r.path}>{r.label}</NavLink>
              </li>
            ))}
            <li>
              <button onClick={onLogout}>
                <LogOut className="size-4" />
                <span>HOME</span>
              </button>
            </li>
          </ul>
        </details>

        {/* Title */}
        <div className="font-semibold truncate select-none">{title}</div>

        {/* Right side */}
        <div className="ml-auto flex items-center gap-1">
          <div className="">
            <Buttonmode />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
