import { useCrm } from '../context/CrmContext';

export default function TeamPage() {
  const { team } = useCrm();

  return (
    <div>
      <h4 className="fw-bold mb-1">Team Management</h4>
      <p className="text-muted small mb-4">Manage sales representatives, roles, and closed revenue quotas.</p>

      <div className="card border-0 shadow-sm rounded-3 overflow-hidden">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light small text-muted">
              <tr>
                <th>Member</th>
                <th>Role</th>
                <th>Deals Closed</th>
                <th>Revenue Generated</th>
                <th>Availability</th>
              </tr>
            </thead>
            <tbody>
              {team.map((m) => (
                <tr key={m.id}>
                  <td>
                    <div className="fw-semibold">{m.name}</div>
                    <div className="text-muted small">{m.email}</div>
                  </td>
                  <td><span className="badge bg-light text-dark border">{m.role}</span></td>
                  <td>{m.dealsClosed}</td>
                  <td className="fw-semibold text-success">₹{(m.revenue / 100000).toFixed(2)}L</td>
                  <td>
                    <span className={`badge ${m.status === 'Online' ? 'bg-success-subtle text-success' : 'bg-secondary-subtle text-secondary'}`}>
                      {m.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
