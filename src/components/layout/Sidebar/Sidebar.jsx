
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  AlertCircle,
  Activity,
  BarChart3,
  ShieldAlert
} from "lucide-react";

import "./Sidebar.css";

const navigationItems = [
  {
    title: "Dashboard",
    path: "/",
    icon: LayoutDashboard
  },
  {
    title: "Incidents",
    path: "/incidents",
    icon: AlertCircle
  },
  {
    title: "Services",
    path: "/services",
    icon: Activity
  },
  {
    title: "Analytics",
    path: "/analytics",
    icon: BarChart3
  }
];

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-brand-icon">
          <ShieldAlert size={22} />
        </div>

        <span className="sidebar-brand-name">IncidentIQ</span>
      </div>

      <div className="sidebar-navigation">
        <p className="sidebar-section-title">WORKSPACE</p>

        <nav className="sidebar-navigation-list">
          {navigationItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  isActive
                    ? "sidebar-navigation-item active"
                    : "sidebar-navigation-item"
                }
              >
                <Icon size={18} />
                <span>{item.title}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="sidebar-footer">
        <div className="sidebar-user-avatar">AM</div>

        <div className="sidebar-user-info">
          <p className="sidebar-user-name">Alex Morgan</p>
          <p className="sidebar-user-role">Administrator</p>
        </div>
      </div>
    </aside>
  );
}

