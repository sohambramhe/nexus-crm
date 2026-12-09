import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Download } from 'lucide-react';
import { useCrm } from '../context/CrmContext';

const quarterlyData = [
  { quarter: 'Q1 FY26', target: 40, achieved: 38 },
  { quarter: 'Q2 FY26', target: 45, achieved: 49 },
  { quarter: 'Q3 FY26', target: 50, achieved: 54 },
  { quarter: 'Q4 FY26', target: 60, achieved: 48.5 },
];

export default function ReportsPage() {
  const { deals } = useCrm();

  const exportCsv = () => {
    const csvRows = [
      ['Deal Title', 'Company', 'Amount (INR)', 'Stage', 'Owner'],
      ...deals.map((d) => [d.title, d.company, d.amount, d.stage, d.owner]),
    ];
    const blob = new Blob([csvRows.map((r) => r.join(',')).join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'nexus-crm-report.csv';
    a.click();
  };

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
        <div>
          <h4 className="fw-bold mb-1">Reports & Analytics</h4>
          <p className="text-muted small mb-0">Quarterly revenue targets vs. actuals and pipeline exports.</p>
        </div>
        <button className="btn btn-outline-primary btn-sm d-flex align-items-center gap-2" onClick={exportCsv}>
          <Download size={15} /> Export Deals CSV
        </button>
      </div>

      <div className="card border-0 shadow-sm rounded-3 p-4">
        <h6 className="fw-bold mb-3">Quarterly Target vs. Achieved (in ₹ Lakhs)</h6>
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <BarChart data={quarterlyData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="quarter" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="target" name="Target (₹L)" fill="#94a3b8" radius={[4, 4, 0, 0]} />
              <Bar dataKey="achieved" name="Achieved (₹L)" fill="#2563eb" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
