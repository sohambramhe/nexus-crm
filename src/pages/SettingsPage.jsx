import { RotateCcw } from 'lucide-react';
import { useCrm } from '../context/CrmContext';

export default function SettingsPage() {
  const { currentUser, setCurrentUser, resetAllData } = useCrm();

  return (
    <div style={{ maxWidth: 640 }}>
      <h4 className="fw-bold mb-1">Workspace Settings</h4>
      <p className="text-muted small mb-4">Update your profile preferences or reset demo storage.</p>

      <div className="card border-0 shadow-sm rounded-3 p-4 mb-4">
        <h6 className="fw-bold mb-3">Profile Details</h6>
        <div className="mb-3">
          <label className="form-label small fw-semibold">Full Name</label>
          <input className="form-control" value={currentUser.name} onChange={(e) => setCurrentUser({ ...currentUser, name: e.target.value })} />
        </div>
        <div className="mb-3">
          <label className="form-label small fw-semibold">Role View</label>
          <select className="form-select" value={currentUser.role} onChange={(e) => setCurrentUser({ ...currentUser, role: e.target.value })}>
            <option value="Admin">Admin</option>
            <option value="Sales Manager">Sales Manager</option>
            <option value="Sales Rep">Sales Rep</option>
          </select>
        </div>
      </div>

      <div className="card border-danger-subtle shadow-sm rounded-3 p-4">
        <h6 className="fw-bold text-danger mb-2">Reset Demo Data</h6>
        <p className="text-muted small">Restore all default leads, deals, and tasks back to initial sample state.</p>
        <button className="btn btn-outline-danger btn-sm d-inline-flex align-items-center gap-2" style={{ width: 'fit-content' }} onClick={resetAllData}>
          <RotateCcw size={15} /> Reset All Data
        </button>
      </div>
    </div>
  );
}
