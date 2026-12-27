# IncidentIQ – Incident Management Platform

IncidentIQ is a React-based incident management dashboard designed to help software teams monitor, manage, and track service incidents.

The application provides a centralized interface for viewing incidents, monitoring service health, and managing incident priorities and statuses.

## Features

- Dashboard with incident overview and metrics
- Incident listing and management
- Create, edit, and delete incidents
- Incident priorities: Critical, High, Medium, Low
- Incident statuses: Open, Investigating, Identified, Resolved
- Search incidents by ID, title, and description
- Filter incidents by status and priority
- Sort incidents by date, priority, and title
- Service health overview
- Responsive dashboard layout

## Tech Stack

- React
- JavaScript
- Vite
- React Router DOM
- Recharts
- Lucide React
- CSS

## Project Structure

```text
src/
├── components/
│   ├── common/
│   ├── dashboard/
│   ├── incidents/
│   └── layout/
├── context/
├── data/
├── hooks/
├── pages/
├── styles/
├── App.jsx
└── main.jsx
```

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project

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

Open the local URL displayed in your terminal.

### 5. Create a production build

```bash
npm run build
```

## Data Management

The application currently uses mock data and React Context API for state management.

Incident changes are reflected across components without requiring prop drilling.

Data is maintained in application memory and resets when the page is refreshed. No backend or database is currently connected.

## Future Improvements

- Incident details page with activity timeline
- Incident status history and updates
- Service health management
- Analytics and reporting dashboard
- Backend API integration
- Database integration
- User authentication and role-based access

## Author

Developed as a frontend development project using React.