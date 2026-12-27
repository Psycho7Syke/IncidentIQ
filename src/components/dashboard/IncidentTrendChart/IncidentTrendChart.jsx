
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import { incidentTrendData } from "../../../data/dashboardData";

import "./IncidentTrendChart.css";

export function IncidentTrendChart() {
  return (
    <div className="incident-trend-chart">
      <div className="incident-trend-chart-header">
        <div>
          <h3 className="incident-trend-chart-title">
            Incident Frequency
          </h3>
          <p className="incident-trend-chart-description">
            Reported incidents over the last 7 days
          </p>
        </div>
      </div>

      <div className="incident-trend-chart-content">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={incidentTrendData}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <CartesianGrid
              stroke="#e2e8f0"
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="date"
              tick={{ fill: "rgb(255, 255, 255)", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              allowDecimals={false}
              tick={{ fill: "rgb(255, 255, 255)", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="incidents"
              stroke="#8ba41c"
              strokeWidth={2.5}
              dot={{ r: 4, fill: "#aa3028" }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

