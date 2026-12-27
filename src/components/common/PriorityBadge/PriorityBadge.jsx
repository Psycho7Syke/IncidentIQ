
import "./PriorityBadge.css";

export function PriorityBadge({ priority }) {
  const priorityClass = priority.toLowerCase();

  return (
    <span className={`priority-badge priority-badge-${priorityClass}`}>
      <span className="priority-badge-dot"></span>
      {priority}
    </span>
  );
}

