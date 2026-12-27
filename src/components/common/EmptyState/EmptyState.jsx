
import { Inbox } from "lucide-react";

import "./EmptyState.css";

export function EmptyState({ title, description }) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        <Inbox size={26} />
      </div>

      <h3 className="empty-state-title">{title}</h3>
      <p className="empty-state-description">{description}</p>
    </div>
  );
}

