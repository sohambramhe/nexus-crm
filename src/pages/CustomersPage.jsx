import { useCrm } from '../context/CrmContext';

export default function CustomersPage() {
  const { customers, globalSearch } = useCrm();
  const filtered = customers.filter(
    (c) => c.name.toLowerCase().includes(globalSearch.toLowerCase()) || c.contactPerson.toLowerCase().includes(globalSearch.toLowerCase())
  );

  return (
    <div>
      <div className="mb-4">
        <h4 className="fw-bold mb-1">Customers Directory</h4>
        <p className="text-muted small mb-0">Active B2B accounts, subscription plans, and lifetime revenue.</p>
      </div>

      <div className="card border-0 shadow-sm rounded-3 overflow-hidden">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light small text-muted">
              <tr>
                <th>Company Name</th>
                <th>Primary Contact</th>
                <th>Plan Tier</th>
                <th>Lifetime Value</th>
                <th>Status</th>
                <th>Joined Date</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((cust) => (
                <tr key={cust.id}>
                  <td className="fw-bold text-primary">{cust.name}</td>
                  <td>
                    <div>{cust.contactPerson}</div>
                    <div className="text-muted small">{cust.email}</div>
                  </td>
                  <td><span className="badge bg-primary-subtle text-primary">{cust.plan}</span></td>
                  <td className="fw-semibold">₹{Number(cust.totalSpent).toLocaleString('en-IN')}</td>
                  <td>
                    <span className={`badge ${cust.status === 'Active' ? 'bg-success-subtle text-success' : 'bg-warning-subtle text-warning'}`}>
                      {cust.status}
                    </span>
                  </td>
                  <td className="text-muted small">{cust.joinedDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
