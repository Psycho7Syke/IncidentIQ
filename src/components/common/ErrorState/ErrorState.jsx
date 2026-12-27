
import { AlertCircle } from "lucide-react";

import "./ErrorState.css";

export function ErrorState({ message = "Something went wrong." }) {
  return (
    <div className="error-state">
      <AlertCircle size={28} />

      <h3 className="error-state-title">Unable to load data</h3>
      <p className="error-state-message">{message}</p>
    </div>
  );
}

