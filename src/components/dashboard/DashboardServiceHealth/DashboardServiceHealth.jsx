
import { Link } from "react-router-dom";

import { StatusBadge } from "../../common/StatusBadge/StatusBadge";

import "./DashboardServiceHealth.css";

export function DashboardServiceHealth({ services }) {
  const operationalCount = services.filter(
    (service) => service.status === "Operational"
  ).length;

  return (
    <div className="dashboard-service-health">
      <div className="dashboard-service-health-header">
        <div>
          <h3 className="dashboard-service-health-title">
            Service Health
          </h3>
          <p className="dashboard-service-health-description">
            Current status of monitored services
          </p>
        </div>

        <Link to="/services" className="dashboard-service-health-link">
          View all
        </Link>
      </div>

      <div className="dashboard-service-health-summary">
        <span className="dashboard-service-health-count">
          {operationalCount} of {services.length} operational
        </span>
      </div>

      <div className="dashboard-service-health-list">
        {services.slice(0, 5).map((service) => (
          <div
            className="dashboard-service-health-item"
            key={service.id}
          >
            <div className="dashboard-service-health-info">
              <span className="dashboard-service-health-name">
                {service.name}
              </span>
              <span className="dashboard-service-health-uptime">
                {service.uptime}% uptime
              </span>
            </div>

            <StatusBadge status={service.status} />
          </div>
        ))}
      </div>
    </div>
  );
}

