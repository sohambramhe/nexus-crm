import { useState } from 'react';
import { Plus, Trash2, ArrowUpRight } from 'lucide-react';
import { useCrm } from '../context/CrmContext';

export default function LeadsPage() {
  const { leads, addLead, deleteLead, convertLeadToCustomer, globalSearch } = useCrm();
  const [statusFilter, setStatusFilter] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', company: '', email: '', phone: '', source: 'Website', status: 'Hot', value: '' });

  const filteredLeads = leads.filter((l) => {
    const matchesSearch = l.name.toLowerCase().includes(globalSearch.toLowerCase()) || l.company.toLowerCase().includes(globalSearch.toLowerCase());
    const matchesStatus = statusFilter === 'All' || l.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addLead({ ...formData, assignedTo: 'Vedant Bramhe', value: Number(formData.value) });
    setFormData({ name: '', company: '', email: '', phone: '', source: 'Website', status: 'Hot', value: '' });
    setShowForm(false);
  };

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
        <div>
          <h4 className="fw-bold mb-1">Leads Management</h4>
          <p className="text-muted small mb-0">Track, qualify, and convert incoming prospects.</p>
        </div>
        <button className="btn btn-primary btn-sm d-flex align-items-center gap-1" onClick={() => setShowForm(!showForm)}>
          <Plus size={16} /> Add New Lead
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="card border-0 shadow-sm p-3 mb-4 rounded-3">
          <div className="row g-2">
            <div className="col-12 col-md-3"><input required className="form-control form-control-sm" placeholder="Contact Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} /></div>
            <div className="col-12 col-md-3"><input required className="form-control form-control-sm" placeholder="Company" value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} /></div>
            <div className="col-12 col-md-2"><input required type="email" className="form-control form-control-sm" placeholder="Email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} /></div>
            <div className="col-12 col-md-2"><input required type="number" className="form-control form-control-sm" placeholder="Deal Value (₹)" value={formData.value} onChange={(e) => setFormData({ ...formData, value: e.target.value })} /></div>
            <div className="col-12 col-md-2 d-flex gap-2">
              <select className="form-select form-select-sm" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
                <option value="Hot">Hot</option>
                <option value="Warm">Warm</option>
                <option value="Cold">Cold</option>
              </select>
              <button type="submit" className="btn btn-success btn-sm">Save</button>
            </div>
          </div>
        </form>
      )}

      <div className="mb-3 d-flex flex-wrap gap-2">
        {['All', 'Hot', 'Warm', 'Cold'].map((st) => (
          <button key={st} className={`btn btn-sm ${statusFilter === st ? 'btn-primary' : 'btn-white bg-white border'}`} onClick={() => setStatusFilter(st)}>
            {st}
          </button>
        ))}
      </div>

      <div className="card border-0 shadow-sm rounded-3 overflow-hidden">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light small text-muted">
              <tr>
                <th>Lead Name</th>
                <th>Company</th>
                <th>Source</th>
                <th>Est. Value</th>
                <th>Status</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredLeads.map((lead) => (
                <tr key={lead.id}>
                  <td>
                    <div className="fw-semibold">{lead.name}</div>
                    <div className="text-muted small">{lead.email}</div>
                  </td>
                  <td>{lead.company}</td>
                  <td><span className="badge bg-light text-dark border">{lead.source}</span></td>
                  <td className="fw-semibold">₹{Number(lead.value).toLocaleString('en-IN')}</td>
                  <td>
                    <span className={`badge ${lead.status === 'Hot' ? 'bg-danger-subtle text-danger' : lead.status === 'Warm' ? 'bg-warning-subtle text-warning' : 'bg-info-subtle text-info'}`}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="text-end text-nowrap">
                    <button className="btn btn-outline-success btn-sm me-2" onClick={() => convertLeadToCustomer(lead)}>
                      <ArrowUpRight size={14} /> Convert
                    </button>
                    <button className="btn btn-outline-danger btn-sm" onClick={() => deleteLead(lead.id)}>
                      <Trash2 size={14} />
                    </button>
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
