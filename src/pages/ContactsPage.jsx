import { Mail, Phone, MapPin } from 'lucide-react';
import { useCrm } from '../context/CrmContext';

export default function ContactsPage() {
  const { contacts, globalSearch } = useCrm();
  const filtered = contacts.filter((c) => c.name.toLowerCase().includes(globalSearch.toLowerCase()) || c.company.toLowerCase().includes(globalSearch.toLowerCase()));

  return (
    <div>
      <h4 className="fw-bold mb-1">Contacts Directory</h4>
      <p className="text-muted small mb-4">Key decision-makers and stakeholders across accounts.</p>

      <div className="row g-3">
        {filtered.map((c) => (
          <div className="col-12 col-sm-6 col-xl-3" key={c.id}>
            <div className="card border-0 shadow-sm rounded-3 h-100">
              <div className="card-body">
                <div className="d-flex align-items-center gap-3 mb-3">
                  <div className="rounded-circle bg-primary-subtle text-primary fw-bold d-flex align-items-center justify-content-center" style={{ width: 44, height: 44 }}>
                    {c.name.charAt(0)}
                  </div>
                  <div>
                    <h6 className="fw-bold mb-0">{c.name}</h6>
                    <span className="text-muted small">{c.role} · {c.company}</span>
                  </div>
                </div>
                <div className="small text-muted d-flex flex-column gap-1">
                  <span><Mail size={14} className="me-2" />{c.email}</span>
                  <span><Phone size={14} className="me-2" />{c.phone}</span>
                  <span><MapPin size={14} className="me-2" />{c.city}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
