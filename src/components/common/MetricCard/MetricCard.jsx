
import "./MetricCard.css";

export function MetricCard({ title, value, description, icon: Icon, color }) {
  return (
    <div className="metric-card">
      <div className="metric-card-content">
        <p className="metric-card-title">{title}</p>
        <h2 className="metric-card-value">{value}</h2>
        <p className="metric-card-description">{description}</p>
      </div>

      <div
        className="metric-card-icon"
        style={{ backgroundColor: color }}
      >
        <Icon size={20} />
      </div>
    </div>
  );
}

