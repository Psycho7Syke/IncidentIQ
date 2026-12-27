
import { Link } from "react-router-dom";

import { StatusBadge } from "../../common/StatusBadge/StatusBadge";
import { PriorityBadge } from "../../common/PriorityBadge/PriorityBadge";

import "./RecentIncidents.css";

export function RecentIncidents({ incidents }) {
  const recentIncidents = [...incidents]
    .sort(
      (a, b) =>
        new Date(b.createdAt) - new Date(a.createdAt)
    )
    .slice(0, 5);

  return (
    <div className="recent-incidents">
      <div className="recent-incidents-header">
        <div>
          <h3 className="recent-incidents-title">
            Recent Incidents
          </h3>
          <p className="recent-incidents-description">
            Latest reported incidents
          </p>
        </div>

        <Link to="/incidents" className="recent-incidents-view-all">
          View all
        </Link>
      </div>

      <div className="recent-incidents-table-wrapper">
        <table className="recent-incidents-table">
          <thead>
            <tr>
              <th>Incident</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Created</th>
            </tr>
          </thead>

          <tbody>
            {recentIncidents.map((incident) => (
              <tr key={incident.id}>
                <td>
                  <Link
                    to={`/incidents/${incident.id}`}
                    className="recent-incidents-name"
                  >
                    <span className="recent-incidents-id">
                      {incident.id}
                    </span>
                    <span>{incident.title}</span>
                  </Link>
                </td>

                <td>
                  <PriorityBadge priority={incident.priority} />
                </td>

                <td>
                  <StatusBadge status={incident.status} />
                </td>

                <td className="recent-incidents-date">
                  {new Date(incident.createdAt).toLocaleDateString(
                    "en-IN",
                    {
                      day: "2-digit",
                      month: "short"
                    }
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

