import { MetricCard } from "../../common/MetricCard/MetricCard";
import {
  AlertCircle,
  Clock,
  Search,
  CheckCircle
} from "lucide-react";

import "./IncidentMetrics.css";

export function IncidentMetrics({ incidents }) {
  const totalIncidents = incidents.length;

  const openIncidents = incidents.filter(
    (incident) => incident.status === "Open"
  ).length;

  const investigatingIncidents = incidents.filter(
    (incident) => incident.status === "Investigating"
  ).length;

  const resolvedIncidents = incidents.filter(
    (incident) => incident.status === "Resolved"
  ).length;

  const metrics = [
    {
      title: "Total Incidents",
      value: totalIncidents,
      icon: AlertCircle,
      color: "#407ecf"
    },
    {
      title: "Open",
      value: openIncidents,
      icon: Clock,
      color: "#cb3a3a"
    },
    {
      title: "Investigating",
      value: investigatingIncidents,
      icon: Search,
      color: "#cdc841"
    },
    {
      title: "Resolved",
      value: resolvedIncidents,
      icon: CheckCircle,
      color: "#3aca6c"
    }
  ];

  return (
    <div className="incident-metrics">
      {metrics.map((metric) => (
        <MetricCard
          key={metric.title}
          title={metric.title}
          value={metric.value}
          icon={metric.icon}
          color={metric.color}
        />
      ))}
    </div>
  );
}

