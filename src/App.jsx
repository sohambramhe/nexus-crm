import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { CrmProvider } from './context/CrmContext';
import AppLayout from './components/layout/AppLayout';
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
import AuthPage from './pages/AuthPage';

export default function App() {
  return (
    <CrmProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="leads" element={<LeadsPage />} />
            <Route path="customers" element={<CustomersPage />} />
            <Route path="pipeline" element={<PipelinePage />} />
            <Route path="tasks" element={<TasksPage />} />
            <Route path="contacts" element={<ContactsPage />} />
            <Route path="reports" element={<ReportsPage />} />
            <Route path="team" element={<TeamPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="upgrade" element={<UpgradePlanPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CrmProvider>
  );
}