import { Check, Sparkles } from 'lucide-react';
import { useCrm } from '../context/CrmContext';

export default function UpgradePlanPage() {
  const { activePlan, setActivePlan } = useCrm();

  const plans = [
    {
      name: 'Starter',
      price: '₹0',
      period: '/month',
      desc: 'For solo founders & small teams getting started.',
      features: ['Up to 500 Leads', 'Basic Kanban Pipeline', 'Email & Task Reminders', '1 Admin Seat'],
      btnClass: 'btn-outline-primary',
    },
    {
      name: 'Pro',
      price: '₹1,499',
      period: '/month',
      popular: true,
      desc: 'For growing sales teams needing automation & reports.',
      features: ['Unlimited Leads & Contacts', 'Advanced Revenue Analytics', 'CSV Exports & Custom Filters', 'Up to 10 Team Members'],
      btnClass: 'btn-primary',
    },
    {
      name: 'Enterprise',
      price: '₹3,999',
      period: '/month',
      desc: 'For large B2B organizations with custom workflows.',
      features: ['Dedicated Account Manager', 'Role-Based Access Control', 'API & Webhook Integrations', 'Unlimited Team Seats'],
      btnClass: 'btn-dark',
    },
  ];

  return (
    <div>
      <div className="text-center mb-5">
        <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-2 mb-2">
          <Sparkles size={14} className="me-1" /> Flexible Pricing Plans
        </span>
        <h3 className="fw-bold">Upgrade Your Nexus CRM Workspace</h3>
        <p className="text-muted small">Scale your sales pipeline with powerful analytics and unlimited team seats.</p>
      </div>

      <div className="row g-4 justify-content-center" style={{ maxWidth: 1050, margin: '0 auto' }}>
        {plans.map((plan) => {
          const isCurrent = activePlan === plan.name;
          return (
            <div className="col-12 col-md-4" key={plan.name}>
              <div className={`card h-100 rounded-4 shadow-sm ${plan.popular ? 'border-primary border-2' : 'border-0'}`}>
                <div className="card-body p-4 d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <h5 className="fw-bold mb-0">{plan.name}</h5>
                    {plan.popular && <span className="badge bg-primary">Most Popular</span>}
                  </div>
                  <p className="text-muted small mb-3">{plan.desc}</p>

                  <div className="mb-4">
                    <span className="fs-2 fw-bold">{plan.price}</span>
                    <span className="text-muted small">{plan.period}</span>
                  </div>

                  <ul className="list-unstyled d-flex flex-column gap-2 small mb-4 flex-grow-1">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="d-flex align-items-center gap-2">
                        <Check size={16} className="text-success flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    className={`btn ${isCurrent ? 'btn-success' : plan.btnClass} w-100 rounded-pill`}
                    onClick={() => setActivePlan(plan.name)}
                    disabled={isCurrent}
                  >
                    {isCurrent ? 'Current Active Plan' : `Switch to ${plan.name}`}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
