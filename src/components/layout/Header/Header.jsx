
import { Bell, Search } from "lucide-react";
import { useLocation } from "react-router-dom";

import "./Header.css";

const pageNames = {
  "/": "Dashboard",
  "/incidents": "Incidents",
  "/services": "Services",
  "/analytics": "Analytics"
};

export function Header() {
  const location = useLocation();

  const currentPage =
    location.pathname.startsWith("/incidents/")
      ? "Incident Details"
      : pageNames[location.pathname] || "Dashboard";

  return (
    <header className="header">
      <div className="header-page-info">
        <p className="header-section">Workspace</p>
        <h2 className="header-title">{currentPage}</h2>
      </div>

      <div className="header-actions">
        <button className="header-search-button" aria-label="Search">
          <Search size={19} />
        </button>

        <button className="header-notification-button" aria-label="Notifications">
          <Bell size={19} />
        </button>
      </div>
    </header>
  );
}

