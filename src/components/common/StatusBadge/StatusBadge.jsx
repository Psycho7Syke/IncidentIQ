
import "./StatusBadge.css";

export function StatusBadge({ status }) {
  const statusClass = status.toLowerCase().replace(" ", "-");

  return (
    <span className={`status-badge status-badge-${statusClass}`}>
      {status}
    </span>
  );
}

