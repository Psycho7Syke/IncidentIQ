
import {
  AlertCircle,
  Activity,
  AlertTriangle,
  CheckCircle
} from "lucide-react";

import { MetricCard } from "../../common/MetricCard/MetricCard";

import "./DashboardMetrics.css";

export function DashboardMetrics({ incidents }) {
  const totalIncidents = incidents.length;

  const activeIncidents = incidents.filter(
    (incident) => incident.status !== "Resolved"
  ).length;

  const criticalIncidents = incidents.filter(
    (incident) =>
      incident.priority === "Critical" &&
      incident.status !== "Resolved"
  ).length;

  const resolvedIncidents = incidents.filter(
    (incident) => incident.status === "Resolved"
  ).length;

  const metrics = [
    {
      title: "Total Incidents",
      value: totalIncidents,
      description: "All reported incidents",
      icon: AlertCircle,
      color: "#407ecf"
    },
    {
      title: "Active Incidents",
      value: activeIncidents,
      description: "Currently unresolved",
      icon: Activity,
      color: "#cdc841"
    },
    {
      title: "Critical Incidents",
      value: criticalIncidents,
      description: "Require immediate attention",
      icon: AlertTriangle,
      color: "#cb3a3a"
    },
    {
      title: "Resolved Incidents",
      value: resolvedIncidents,
      description: "Successfully resolved",
      icon: CheckCircle,
      color: "#3aca6c"
    }
  ];

  return (
    <div className="dashboard-metrics">
      {metrics.map((metric) => (
        <MetricCard
          key={metric.title}
          {...metric}
        />
      ))}
    </div>
  );
}

