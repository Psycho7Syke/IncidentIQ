
import { Eye, Pencil, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { StatusBadge } from "../../common/StatusBadge/StatusBadge";
import { PriorityBadge } from "../../common/PriorityBadge/PriorityBadge";
import { EmptyState } from "../../common/EmptyState/EmptyState";

import "./IncidentTable.css";

export function IncidentTable({ incidents, onEdit, onDelete }) {
    const navigate = useNavigate();

    function formatDate(date) {
        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    }

    if (incidents.length === 0) {
        return (
            <EmptyState
                title="No incidents found"
                description="Try changing your search or filter criteria."
            />
        );
    }

    return (
        <div className="incident-table-container">
            <table className="incident-table">
                <thead>
                    <tr>
                        <th>Incident</th>
                        <th>Priority</th>
                        <th>Status</th>
                        <th>Assigned To</th>
                        <th>Created At</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {incidents.map((incident) => (
                        <tr key={incident.id}>
                            <td>
                                <div className="incident-table-info">
                                    <span className="incident-table-id">
                                        {incident.id}
                                    </span>
                                    <span className="incident-table-title">
                                        {incident.title}
                                    </span>
                                </div>
                            </td>

                            <td>
                                <PriorityBadge priority={incident.priority} />
                            </td>

                            <td>
                                <StatusBadge status={incident.status} />
                            </td>

                            <td>{incident.assignedTo}</td>

                            <td>{formatDate(incident.createdAt)}</td>

                            <td>
                                <div className="incident-table-actions">
                                    <button
                                        title="View incident"
                                        onClick={() =>
                                            navigate(`/incidents/${incident.id}`)
                                        }
                                    >
                                        <Eye size={16} />
                                    </button>

                                    <button
                                        title="Edit incident"
                                        onClick={() => onEdit(incident)}
                                    >
                                        <Pencil size={16} />
                                    </button>

                                    <button
                                        title="Delete incident"
                                        onClick={() => onDelete(incident)}
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

