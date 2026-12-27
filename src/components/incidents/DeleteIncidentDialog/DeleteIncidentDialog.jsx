import { Modal } from "../../common/Modal/Modal";
import "./DeleteIncidentDialog.css";

export function DeleteIncidentDialog({ incident, onClose, onConfirm }) {
  return (
    <Modal title="Delete Incident" onClose={onClose}>
      <div className="delete-incident-dialog">
        <p>
          Are you sure you want to delete this incident?
        </p>

        <div className="delete-incident-details">
          <strong>{incident.id}</strong>
          <span>{incident.title}</span>
        </div>

        <p className="delete-incident-warning">
          This action cannot be undone.
        </p>

        <div className="delete-incident-actions">
          <button
            type="button"
            className="delete-incident-cancel"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            type="button"
            className="delete-incident-confirm"
            onClick={onConfirm}
          >
            Delete Incident
          </button>
        </div>
      </div>
    </Modal>
  );
}

