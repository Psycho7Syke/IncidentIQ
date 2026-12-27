import { useContext } from "react";
import { IncidentContext } from "../context/IncidentContext.js";

export function useIncidents() {
  const context = useContext(IncidentContext);

  if (!context) {
    throw new Error(
      "useIncidents must be used inside IncidentProvider"
    );
  }

  return context;
}

