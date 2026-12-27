
import { useState } from "react";

import { Modal } from "../../common/Modal/Modal";

import "./IncidentForm.css";

export function IncidentForm({ services, incident, onClose, onSubmit }) {
    const [formData, setFormData] = useState({
        title: incident?.title || "",
        description: incident?.description || "",
        priority: incident?.priority || "Medium",
        status: incident?.status || "Open",
        serviceId: incident?.serviceId || services[0]?.id || "",
        assignedTo: incident?.assignedTo || "Alex Morgan"
    });

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    }

    function handleSubmit(event) {
        event.preventDefault();

        onSubmit(formData);
        onClose();
    }

    return (
        <Modal
            title={incident ? "Edit Incident" : "Create New Incident"}
            onClose={onClose}
        >
            <form className="incident-form" onSubmit={handleSubmit}>
                <div className="incident-form-group">
                    <label htmlFor="title">Incident Title</label>
                    <input
                        id="title"
                        name="title"
                        type="text"
                        placeholder="Enter incident title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="incident-form-group">
                    <label htmlFor="description">Description</label>
                    <textarea
                        id="description"
                        name="description"
                        placeholder="Describe the incident"
                        value={formData.description}
                        onChange={handleChange}
                        rows="4"
                        required
                    />
                </div>

                <div className="incident-form-row">
                    <div className="incident-form-group">
                        <label htmlFor="priority">Priority</label>
                        <select
                            id="priority"
                            name="priority"
                            value={formData.priority}
                            onChange={handleChange}
                        >
                            <option value="Critical">Critical</option>
                            <option value="High">High</option>
                            <option value="Medium">Medium</option>
                            <option value="Low">Low</option>
                        </select>
                    </div>

                    <div className="incident-form-group">
                        <label htmlFor="status">Status</label>
                        <select
                            id="status"
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                        >
                            <option value="Open">Open</option>
                            <option value="Investigating">Investigating</option>
                            <option value="Identified">Identified</option>
                            <option value="Resolved">Resolved</option>
                        </select>
                    </div>
                </div>

                <div className="incident-form-group">
                    <label htmlFor="serviceId">Affected Service</label>
                    <select
                        id="serviceId"
                        name="serviceId"
                        value={formData.serviceId}
                        onChange={handleChange}
                        required
                    >
                        {services.map((service) => (
                            <option key={service.id} value={service.id}>
                                {service.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="incident-form-group">
                    <label htmlFor="assignedTo">Assigned To</label>
                    <select
                        id="assignedTo"
                        name="assignedTo"
                        value={formData.assignedTo}
                        onChange={handleChange}
                    >
                        <option value="Alex Morgan">Alex Morgan</option>
                        <option value="Sarah Chen">Sarah Chen</option>
                        <option value="James Wilson">James Wilson</option>
                        <option value="Emily Davis">Emily Davis</option>
                    </select>
                </div>

                <div className="incident-form-actions">
                    <button
                        type="button"
                        className="incident-form-cancel"
                        onClick={onClose}
                    >
                        Cancel
                    </button>

                    <button type="submit" className="incident-form-submit">
                        {incident ? "Save Changes" : "Create Incident"}
                    </button>
                </div>
            </form>
        </Modal>
    );
}

