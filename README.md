# IncidentIQ – Incident Management Platform

A React-based incident management dashboard designed to help software teams monitor, manage, and track application incidents and service health.

IncidentIQ provides a centralized interface for viewing incidents, managing priorities, tracking statuses, and monitoring service health through an interactive dashboard.

---

## Project Overview

IncidentIQ is a frontend application built to simulate an incident management platform used by software engineering and operations teams.

It allows users to manage incidents throughout their lifecycle, from reporting and investigation to resolution.

The application focuses on reusable React components, centralized state management, routing, data visualization, and responsive UI design.

## Features

### Dashboard
- Overview of total, active, critical, and resolved incidents.
- Incident trend visualization.
- Priority distribution chart.
- Recent incidents overview.
- Service health summary.

### Incident Management
- Create new incidents.
- Edit existing incidents.
- Delete incidents with confirmation.
- Assign incidents to team members.
- Associate incidents with services.
- Set incident priorities and statuses.

### Search, Filter and Sort
- Search incidents by ID, title, and description.
- Filter incidents by status.
- Filter incidents by priority.
- Sort incidents by newest and oldest.
- Sort by priority and incident title.

### Service Monitoring
- View available services.
- Monitor service operational status.
- Display service uptime.
- View service response times.

### User Interface
- Sidebar navigation.
- Reusable UI components.
- Modal-based forms.
- Status and priority indicators.
- Responsive page layouts.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| React | Building the user interface |
| JavaScript | Application logic |
| Vite | Development server and build tool |
| React Router DOM | Client-side navigation |
| Recharts | Dashboard charts and data visualization |
| Lucide React | Icons |
| CSS | Styling and responsive design |
| React Context API | Centralized application state |

---

## Screenshots

### Dashboard

![IncidentIQ Dashboard](screenshots/Dashboard.jpg)

### Incident Management

![Incident Management](screenshots/Incidents.jpg)

### Create Incident

![Create Incident](screenshots/Create_Incident.jpg)

### Delete Confirmation

![Delete Incident Confirmation](screenshots/Delete_Confirmation.jpg)

---

## Project Structure

```text
incidentiq/
│
├── public/
│
├── src/
│   │
│   ├── assets/
│   │   └── images/
│   │
│   ├── components/
│   │   ├── common/
│   │   │   ├── EmptyState/
│   │   │   ├── ErrorState/
│   │   │   ├── LoadingState/
│   │   │   ├── MetricCard/
│   │   │   ├── Modal/
│   │   │   ├── PageHeader/
│   │   │   ├── PriorityBadge/
│   │   │   └── StatusBadge/
│   │   │
│   │   ├── dashboard/
│   │   │   ├── DashboardMetrics/
│   │   │   ├── DashboardServiceHealth/
│   │   │   ├── IncidentTrendChart/
│   │   │   ├── PriorityDistribution/
│   │   │   └── RecentIncidents/
│   │   │
│   │   ├── incidents/
│   │   │   ├── DeleteIncidentDialog/
│   │   │   ├── IncidentFilters/
│   │   │   ├── IncidentForm/
│   │   │   ├── IncidentMetrics/
│   │   │   └── IncidentTable/
│   │   │
│   │   └── layout/
│   │       ├── AppLayout/
│   │       ├── Header/
│   │       └── Sidebar/
│   │
│   ├── context/
│   │   ├── IncidentContext.js
│   │   └── IncidentContext.jsx
│   │
│   ├── data/
│   │   ├── dashboardData.js
│   │   ├── incidentsData.js
│   │   └── servicesData.js
│   │
│   ├── hooks/
│   │   └── useIncidents.js
│   │
│   ├── pages/
│   │   ├── Dashboard/
│   │   ├── Incidents/
│   │   ├── IncidentDetails/
│   │   ├── Services/
│   │   └── Analytics/
│   │
│   ├── styles/
│   │   ├── variables.css
│   │   ├── global.css
│   │   └── components.css
│   │
│   ├── utils/
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── screenshots/
│   ├── dashboard.png
│   ├── incidents.png
│   ├── create-incident.png
│   └── delete-confirmation.png
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

---

## Installation and Setup

Follow these steps to run IncidentIQ locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd incidentiq
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to access the application.

### 5. Create a production build

```bash
npm run build
```

---

## Application Architecture

IncidentIQ follows a component-based architecture to keep the application organized and maintainable.

### Component-Based Architecture

The user interface is divided into reusable components, with separate responsibilities for layout, dashboard sections, incident management, and common UI elements.

### React Context API

The Context API is used for centralized incident state management.

The `IncidentProvider` manages incident data and provides functions to:

- Add incidents.
- Update incidents.
- Delete incidents.
- Add timeline updates.

The custom `useIncidents` hook provides convenient access to the shared context.

### React Router

React Router DOM handles navigation between the application pages and provides a shared application layout.

### Data Visualization

Recharts is used to create dashboard charts for incident trends and priority distribution.

---

## Data Management

The current version uses predefined mock data stored in JavaScript files.

React Context API and `useState` manage application data during runtime.

**Current limitations:**

- No backend API integration.
- No database connection.
- No user authentication.
- Data changes are not persisted after a browser refresh.
- Dashboard trend chart currently uses illustrative sample data.

This version is a frontend prototype focused on React functionality and user interface development.

---

## Future Improvements

The following improvements are planned for future versions:

- Complete incident details page.
- Incident activity timeline and status history.
- Advanced service health management.
- Analytics and reporting dashboard.
- Backend API integration.
- Database integration.
- User authentication and role-based access control.
- Persistent incident data.

