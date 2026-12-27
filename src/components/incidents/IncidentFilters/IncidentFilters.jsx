import { Search, Filter } from "lucide-react";
import "./IncidentFilters.css";

export function IncidentFilters({
  search,
  setSearch,
  status,
  setStatus,
  priority,
  setPriority,
  sortBy,
  setSortBy
}) {
  return (
    <div className="incident-filters">
      <div className="incident-search">
        <Search size={18} />

        <input
          type="text"
          placeholder="Search by ID, title or description..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <div className="incident-filter-options">
        <div className="incident-filter-select">
          <Filter size={16} />

          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Open">Open</option>
            <option value="Investigating">Investigating</option>
            <option value="Identified">Identified</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>

        <select
          value={priority}
          onChange={(event) => setPriority(event.target.value)}
        >
          <option value="All">All Priorities</option>
          <option value="Critical">Critical</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        <select
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="priority">Highest Priority</option>
          <option value="title">Title (A-Z)</option>
        </select>
      </div>
    </div>
  );
}

