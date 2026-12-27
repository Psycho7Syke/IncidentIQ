import { BrowserRouter, Routes, Route } from "react-router-dom";
import { IncidentProvider } from "./context/IncidentContext.jsx";

import { AppLayout } from "./components/layout/AppLayout/AppLayout";
import { Dashboard } from "./pages/Dashboard/Dashboard";
import { Incidents } from "./pages/Incidents/Incidents";

export function App() {
  return (
    <BrowserRouter>
      <IncidentProvider>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/incidents" element={<Incidents />} />
            <Route path="/incidents/:id" element={<h1>Incident Details Page</h1>} />
            <Route path="/services" element={<h1>Services Page</h1>} />
            <Route path="/analytics" element={<h1>Analytics Page</h1>} />
          </Route>
        </Routes>
      </IncidentProvider>
    </BrowserRouter>
  );
}


