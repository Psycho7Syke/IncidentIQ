
import "./LoadingState.css";

export function LoadingState({ message = "Loading..." }) {
  return (
    <div className="loading-state">
      <div className="loading-state-spinner"></div>
      <p className="loading-state-message">{message}</p>
    </div>
  );
}

