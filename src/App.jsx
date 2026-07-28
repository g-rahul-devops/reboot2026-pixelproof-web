import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";
import Result from "./pages/Result";
import AuditTrail from "./pages/AuditTrail";
import Processing from "./pages/Processing";
import History from "./pages/History";
import Reports from "./pages/Reports";
import Analytics from "./pages/Analytics";

function App() {
  return (
    <Routes>

      <Route path="/" element={<Login />} />

      <Route path="/dashboard" element={<Dashboard />} />

      <Route path="/upload" element={<Upload />} />

      <Route path="/processing" element={<Processing />} />

      <Route path="/result" element={<Result />} />

      <Route path="/history" element={<History />} />

      <Route path="/reports" element={<Reports />} />

      <Route path="/audittrail" element={<AuditTrail />} />

      <Route path="/analytics" element={<Analytics />} />

      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
  );
}

export default App;