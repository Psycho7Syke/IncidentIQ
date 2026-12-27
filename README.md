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

![IncidentIQ Dashboard](screenshots/dashboard.png)

### Incident Management

![Incident Management](screenshots/incidents.png)

### Create Incident

![Create Incident](screenshots/create-incident.png)

### Delete Confirmation

![Delete Incident Confirmation](screenshots/delete-confirmation.png)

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
