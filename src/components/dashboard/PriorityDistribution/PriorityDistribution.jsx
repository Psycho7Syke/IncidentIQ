
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend
} from "recharts";

import "./PriorityDistribution.css";

const priorityColors = {
  Critical: "#dc2626",
  High: "#ea580c",
  Medium: "#d97706",
  Low: "#16a34a"
};

export function PriorityDistribution({ incidents }) {
  const priorities = ["Critical", "High", "Medium", "Low"];

  const chartData = priorities.map((priority) => ({
    name: priority,
    value: incidents.filter(
      (incident) => incident.priority === priority
    ).length
  }));

  return (
    <div className="priority-distribution">
      <div className="priority-distribution-header">
        <h3 className="priority-distribution-title">
          Incidents by Priority
        </h3>
        <p className="priority-distribution-description">
          Distribution across all incidents
        </p>
      </div>

      <div className="priority-distribution-content">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={3}
            >
              {chartData.map((entry) => (
                <Cell
                  key={entry.name}
                  fill={priorityColors[entry.name]}
                />
              ))}
            </Pie>

            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

