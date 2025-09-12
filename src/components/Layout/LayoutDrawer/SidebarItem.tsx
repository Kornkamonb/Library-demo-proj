import { NavLink } from "react-router-dom";

type Props = {
  to: string;
  label: string;
  collapsed?: boolean;
};

const SidebarItem = ({ to, label, collapsed }: Props) => {
  return (
    <li>
      <NavLink
        to={to}
        className={({ isActive }) =>
          ["group", isActive ? "bg-base-200 text-primary font-bold" : ""].join(
            " "
          )
        }
        title={collapsed ? label : undefined}
        aria-label={label}
      >
        {/* bullet (สามารถเปลี่ยนเป็นไอคอนได้) */}
        <span className="size-6 rounded-full bg-base-content/70 ml-1" />
        {!collapsed && <span className="flex-1 ml-1">{label}</span>}
      </NavLink>
    </li>
  );
};

export default SidebarItem;
