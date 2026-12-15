import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { CrmProvider, useCrm } from './context/CrmContext';
import AppLayout from './components/layout/AppLayout';
import SignupPage from './pages/SignupPage';
import LoginPage from './pages/LoginPage';
import NotFoundPage from './pages/NotFoundPage';
import DashboardPage from './pages/DashboardPage';
import LeadsPage from './pages/LeadsPage';
import CustomersPage from './pages/CustomersPage';
import PipelinePage from './pages/PipelinePage';
import TasksPage from './pages/TasksPage';
import ContactsPage from './pages/ContactsPage';
import ReportsPage from './pages/ReportsPage';
import TeamPage from './pages/TeamPage';
import SettingsPage from './pages/SettingsPage';
import UpgradePlanPage from './pages/UpgradePlanPage';

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useCrm();
  return isAuthenticated ? children : <Navigate to="/signup" replace />;
}

export default function App() {
  return (
    <CrmProvider>
      <BrowserRouter>
        <Routes>
          {/* Website open karne par sabse pehle Signup page dikhega */}
          <Route path="/" element={<SignupPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Protected CRM Workspace Routes */}
          <Route
            element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/leads" element={<LeadsPage />} />
            <Route path="/customers" element={<CustomersPage />} />
            <Route path="/pipeline" element={<PipelinePage />} />
            <Route path="/tasks" element={<TasksPage />} />
            <Route path="/contacts" element={<ContactsPage />} />
            <Route path="/reports" element={<ReportsPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/upgrade" element={<UpgradePlanPage />} />
          </Route>

          {/* Kisi bhi galat URL ke liye Custom 404 Error Page */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </CrmProvider>
  );
}
