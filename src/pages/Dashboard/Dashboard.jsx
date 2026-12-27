
import { PageHeader } from "../../components/common/PageHeader/PageHeader";

import { DashboardMetrics } from "../../components/dashboard/DashboardMetrics/DashboardMetrics";
import { IncidentTrendChart } from "../../components/dashboard/IncidentTrendChart/IncidentTrendChart";
import { PriorityDistribution } from "../../components/dashboard/PriorityDistribution/PriorityDistribution";
import { RecentIncidents } from "../../components/dashboard/RecentIncidents/RecentIncidents";
import { DashboardServiceHealth } from "../../components/dashboard/DashboardServiceHealth/DashboardServiceHealth";

import { useIncidents } from "../../hooks/useIncidents";

import "./Dashboard.css";

export function Dashboard() {
  const { incidents, services } = useIncidents();

  return (
    <div className="dashboard">
      <PageHeader
        title="Dashboard"
        description="Monitor incidents and service health across your workspace."
      />

      <DashboardMetrics incidents={incidents} />

      <div className="dashboard-charts">
        <IncidentTrendChart />
        <PriorityDistribution incidents={incidents} />
      </div>

      <div className="dashboard-bottom">
        <RecentIncidents incidents={incidents} />
        <DashboardServiceHealth services={services} />
      </div>
    </div>
  );
}

