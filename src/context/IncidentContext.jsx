
import { useState } from "react";
import { IncidentContext } from "./IncidentContext";

import { initialIncidents } from "../data/incidentsData";
import { initialServices } from "../data/servicesData";


export function IncidentProvider({ children }) {
  const [incidents, setIncidents] = useState(initialIncidents);
  const [services] = useState(initialServices);

  function addIncident(incidentData) {
    const timestamp = new Date().toISOString();

    const newIncident = {
      ...incidentData,
      id: `INC-${Date.now()}`,
      createdAt: timestamp,
      updatedAt: timestamp,
      resolvedAt: null,
      timeline: [
        {
          id: `UPD-${Date.now()}`,
          status: incidentData.status,
          message: "Incident created.",
          author: "Alex Morgan",
          timestamp
        }
      ]
    };

    setIncidents((previous) => [newIncident, ...previous]);
  }

  function updateIncident(id, updatedData) {
    setIncidents((previous) =>
      previous.map((incident) =>
        incident.id === id
          ? {
              ...incident,
              ...updatedData,
              updatedAt: new Date().toISOString()
            }
          : incident
      )
    );
  }

  function deleteIncident(id) {
    setIncidents((previous) =>
      previous.filter((incident) => incident.id !== id)
    );
  }

  function addTimelineUpdate(id, updateData) {
    const timestamp = new Date().toISOString();

    setIncidents((previous) =>
      previous.map((incident) => {
        if (incident.id !== id) return incident;

        return {
          ...incident,
          status: updateData.status,
          updatedAt: timestamp,
          resolvedAt:
            updateData.status === "Resolved"
              ? timestamp
              : incident.resolvedAt,
          timeline: [
            ...incident.timeline,
            {
              id: `UPD-${Date.now()}`,
              ...updateData,
              timestamp
            }
          ]
        };
      })
    );
  }

  return (
    <IncidentContext.Provider
      value={{
        incidents,
        services,
        addIncident,
        updateIncident,
        deleteIncident,
        addTimelineUpdate
      }}
    >
      {children}
    </IncidentContext.Provider>
  );
}

