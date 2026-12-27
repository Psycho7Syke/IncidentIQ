import { useState } from "react";
import { Plus } from "lucide-react";

import { PageHeader } from "../../components/common/PageHeader/PageHeader";
import { IncidentMetrics } from "../../components/incidents/IncidentMetrics/IncidentMetrics.jsx";
import { IncidentFilters } from "../../components/incidents/IncidentFilters/IncidentFilters.jsx";
import { IncidentTable } from "../../components/incidents/IncidentTable/IncidentTable";
import { IncidentForm } from "../../components/incidents/IncidentForm/IncidentForm";
import { DeleteIncidentDialog } from "../../components/incidents/DeleteIncidentDialog/DeleteIncidentDialog";

import { useIncidents } from "../../hooks/useIncidents";

import "./Incidents.css";

export function Incidents() {
    const { incidents, services, addIncident, updateIncident, deleteIncident } = useIncidents();

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("All");
    const [priority, setPriority] = useState("All");
    const [sortBy, setSortBy] = useState("newest");
    const [showForm, setShowForm] = useState(false);
    const [selectedIncident, setSelectedIncident] = useState(null);
    const [incidentToDelete, setIncidentToDelete] = useState(null);

    const filteredIncidents = incidents
        .filter((incident) => {
            const searchValue = search.toLowerCase();

            const matchesSearch =
                incident.id.toLowerCase().includes(searchValue) ||
                incident.title.toLowerCase().includes(searchValue) ||
                incident.description.toLowerCase().includes(searchValue);

            const matchesStatus =
                status === "All" || incident.status === status;

            const matchesPriority =
                priority === "All" || incident.priority === priority;

            return matchesSearch && matchesStatus && matchesPriority;
        })
        .sort((a, b) => {
            if (sortBy === "newest") {
                return new Date(b.createdAt) - new Date(a.createdAt);
            }

            if (sortBy === "oldest") {
                return new Date(a.createdAt) - new Date(b.createdAt);
            }

            if (sortBy === "priority") {
                const priorityOrder = {
                    Critical: 1,
                    High: 2,
                    Medium: 3,
                    Low: 4
                };

                return priorityOrder[a.priority] - priorityOrder[b.priority];
            }

            if (sortBy === "title") {
                return a.title.localeCompare(b.title);
            }

            return 0;
        });


    return (
        <div className="incidents-page">
            <PageHeader
                title="Incidents"
                description="Monitor, manage and resolve all reported incidents."
                action={
                    <button
                        className="incidents-create-button"
                        onClick={() => {
                            setSelectedIncident(null);
                            setShowForm(true);
                        }}
                    >
                        <Plus size={17} />
                        Create Incident
                    </button>
                }
            />

            <IncidentMetrics incidents={incidents} />

            <IncidentFilters
                search={search}
                setSearch={setSearch}
                status={status}
                setStatus={setStatus}
                priority={priority}
                setPriority={setPriority}
                sortBy={sortBy}
                setSortBy={setSortBy}
            />

            <IncidentTable
                incidents={filteredIncidents}
                onEdit={(incident) => {
                    setSelectedIncident(incident);
                    setShowForm(true);
                }}
                onDelete={(incident) => {
                    setIncidentToDelete(incident);
                }}
            />

            <div className="incidents-results">
                Showing {filteredIncidents.length} of {incidents.length} incidents
            </div>

            {showForm && (
                <IncidentForm
                    services={services}
                    incident={selectedIncident}
                    onClose={() => {
                        setShowForm(false);
                        setSelectedIncident(null);
                    }}
                    onSubmit={(formData) => {
                        if (selectedIncident) {
                            updateIncident(selectedIncident.id, formData);
                        } else {
                            addIncident(formData);
                        }
                    }}
                />
            )}

            {incidentToDelete && (
                <DeleteIncidentDialog
                    incident={incidentToDelete}
                    onClose={() => setIncidentToDelete(null)}
                    onConfirm={() => {
                        deleteIncident(incidentToDelete.id);
                        setIncidentToDelete(null);
                    }}
                />
            )}

        </div>
    );
}

