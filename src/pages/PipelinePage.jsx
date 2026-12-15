import { useState } from 'react';
import { Plus, ArrowRight, ArrowLeft } from 'lucide-react';
import { useCrm } from '../context/CrmContext';

const STAGES = ['New Lead', 'Qualified', 'Proposal Sent', 'Won'];

export default function PipelinePage() {
  const { deals, moveDealStage, addDeal } = useCrm();
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('');
  const [amount, setAmount] = useState('');

  const handleCreate = (e) => {
    e.preventDefault();
    if (!title || !company) return;
    addDeal({ title, company, amount: Number(amount) || 200000, stage: 'New Lead', owner: 'Vedant Bramhe', closeDate: '2027-01-15' });
    setTitle(''); setCompany(''); setAmount('');
  };

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <div>
          <h4 className="fw-bold mb-1">Deals Pipeline</h4>
          <p className="text-muted small mb-0">Move deals across stages to track forecasted revenue.</p>
        </div>

        <form onSubmit={handleCreate} className="d-flex flex-wrap gap-2">
          <input className="form-control form-control-sm" style={{ width: 150 }} placeholder="Deal Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
          <input className="form-control form-control-sm" style={{ width: 140 }} placeholder="Company" value={company} onChange={(e) => setCompany(e.target.value)} required />
          <input type="number" className="form-control form-control-sm" style={{ width: 130 }} placeholder="Amount (₹)" value={amount} onChange={(e) => setAmount(e.target.value)} required />
          <button className="btn btn-primary btn-sm d-flex align-items-center gap-1 text-nowrap">
            <Plus size={15} /> Add Deal
          </button>
        </form>
      </div>

      <div className="d-flex gap-3 overflow-auto pb-3">
        {STAGES.map((stage, stageIdx) => {
          const stageDeals = deals.filter((d) => d.stage === stage);
          const stageSum = stageDeals.reduce((acc, d) => acc + Number(d.amount), 0);

          return (
            <div key={stage} className="kanban-col p-3 flex-grow-1">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <h6 className="fw-bold mb-0">{stage} ({stageDeals.length})</h6>
                <span className="badge bg-white text-dark border">₹{(stageSum / 100000).toFixed(1)}L</span>
              </div>

              <div className="d-flex flex-column gap-2 mt-3">
                {stageDeals.map((deal) => (
                  <div key={deal.id} className="card border-0 shadow-sm rounded-3">
                    <div className="card-body p-3">
                      <div className="fw-bold mb-1">{deal.title}</div>
                      <div className="text-muted small mb-2">{deal.company}</div>
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="fw-semibold text-primary small">₹{Number(deal.amount).toLocaleString('en-IN')}</span>
                        <div className="btn-group btn-group-sm">
                          {stageIdx > 0 && (
                            <button className="btn btn-outline-secondary py-0 px-1" onClick={() => moveDealStage(deal.id, STAGES[stageIdx - 1])}>
                              <ArrowLeft size={13} />
                            </button>
                          )}
                          {stageIdx < STAGES.length - 1 && (
                            <button className="btn btn-outline-primary py-0 px-1" onClick={() => moveDealStage(deal.id, STAGES[stageIdx + 1])}>
                              <ArrowRight size={13} />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
