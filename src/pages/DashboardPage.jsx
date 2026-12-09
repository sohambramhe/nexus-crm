import { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import { Users, UserCheck, Handshake, IndianRupee, Calendar } from 'lucide-react';
import { useCrm } from '../context/CrmContext';
import { dashboardRangeDatasets } from '../data/mockCrmData';

export default function DashboardPage() {
  const { leads, customers, deals, tasks, currentUser } = useCrm();
  const [dateRange, setDateRange] = useState('30d');

  const activeDataset = dashboardRangeDatasets[dateRange];
  const baseRevenue = deals.reduce((sum, d) => sum + Number(d.amount), 0);
  const scaledRevenue = (baseRevenue * activeDataset.revenueMultiplier) / 100000;

  const kpis = [
    {
      label: 'Total Leads',
      value: (leads.length + activeDataset.leadsBonus).toLocaleString('en-IN'),
      growth: activeDataset.leadsGrowth,
      icon: <Users size={20} className="text-primary" />,
      bg: 'bg-primary-subtle',
    },
    {
      label: 'Total Customers',
      value: (customers.length + activeDataset.customersBonus).toLocaleString('en-IN'),
      growth: activeDataset.customersGrowth,
      icon: <UserCheck size={20} className="text-success" />,
      bg: 'bg-success-subtle',
    },
    {
      label: 'Active Deals',
      value: (deals.length + activeDataset.dealsBonus).toLocaleString('en-IN'),
      growth: activeDataset.dealsGrowth,
      icon: <Handshake size={20} style={{ color: '#7c3aed' }} />,
      bg: 'bg-light',
    },
    {
      label: 'Total Revenue',
      value: `₹${scaledRevenue.toFixed(1)}L`,
      growth: activeDataset.revenueGrowth,
      icon: <IndianRupee size={20} className="text-warning" />,
      bg: 'bg-warning-subtle',
    },
  ];

  return (
    <div>
      {/* Header + Interactive Date Range Selector */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
        <div>
          <h4 className="fw-bold mb-1">Welcome back, {currentUser.name.split(' ')[0]}! 👋</h4>
          <p className="text-muted small mb-0">Here's what's happening with your business ({activeDataset.label}).</p>
        </div>

        <div className="d-flex align-items-center gap-2 bg-white border rounded-3 px-2 py-1 shadow-sm">
          <Calendar size={15} className="text-primary" />
          <select
            className="form-select form-select-sm border-0 fw-medium"
            style={{ boxShadow: 'none', cursor: 'pointer' }}
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
          >
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
            <option value="6m">Last 6 Months</option>
          </select>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="row g-3 mb-4">
        {kpis.map((item, i) => (
          <div className="col-12 col-sm-6 col-xl-3" key={i}>
            <div className="card border-0 shadow-sm rounded-3 h-100">
              <div className="card-body d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center gap-3">
                  <div className={`p-3 rounded-3 ${item.bg}`}>{item.icon}</div>
                  <div>
                    <h4 className="fw-bold mb-0">{item.value}</h4>
                    <span className="text-muted small">{item.label}</span>
                  </div>
                </div>
                <span className="badge bg-success-subtle text-success rounded-pill">{item.growth}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Revenue Overview + Lead Sources */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-lg-8">
          <div className="card border-0 shadow-sm rounded-3 h-100">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h6 className="fw-bold mb-0">Revenue Overview ({activeDataset.label})</h6>
                <span className="badge bg-primary-subtle text-primary">INR (₹ Lakhs)</span>
              </div>
              <div style={{ width: '100%', height: 240 }}>
                <ResponsiveContainer>
                  <AreaChart data={activeDataset.revenueTrend}>
                    <defs>
                      <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2563eb" stopOpacity={0.25} />
                        <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="date" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tickFormatter={(v) => `${v}L`} tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                    <Tooltip formatter={(v) => [`₹${v}L`, 'Revenue']} />
                    <Area type="monotone" dataKey="value" stroke="#2563eb" strokeWidth={2.5} fill="url(#revGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-4">
          <div className="card border-0 shadow-sm rounded-3 h-100">
            <div className="card-body">
              <h6 className="fw-bold mb-2">Lead Sources</h6>
              <div style={{ width: '100%', height: 165 }}>
                <ResponsiveContainer>
                  <PieChart>
                    <Pie
                      data={activeDataset.sourceData}
                      innerRadius={45}
                      outerRadius={68}
                      dataKey="value"
                      paddingAngle={3}
                      isAnimationActive={false}
                    >
                      {activeDataset.sourceData.map((s, idx) => (
                        <Cell key={idx} fill={s.color} stroke="none" />
                      ))}
                    </Pie>
                    <Tooltip formatter={(val) => [`${val}%`, 'Share']} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              {activeDataset.sourceData.map((s, i) => (
                <div key={i} className="d-flex justify-content-between small mb-1">
                  <span><span style={{ color: s.color }}>●</span> {s.name}</span>
                  <span className="fw-semibold">{s.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 3 Widgets */}
      <div className="row g-3">
        <div className="col-12 col-lg-4">
          <div className="card border-0 shadow-sm rounded-3 h-100">
            <div className="card-body">
              <h6 className="fw-bold mb-3">Recent Activities</h6>
              <ul className="list-group list-group-flush small">
                <li className="list-group-item px-0 d-flex justify-content-between align-items-center">
                  <div><strong>Priya Sharma</strong> added a new lead<div className="text-muted">2 mins ago</div></div>
                  <span className="badge bg-primary-subtle text-primary">Lead</span>
                </li>
                <li className="list-group-item px-0 d-flex justify-content-between align-items-center">
                  <div><strong>Rohan Kapoor</strong> closed a deal<div className="text-muted">1 hour ago</div></div>
                  <span className="badge bg-success-subtle text-success">Deal</span>
                </li>
                <li className="list-group-item px-0 d-flex justify-content-between align-items-center">
                  <div><strong>Sneha Patel</strong> created a task<div className="text-muted">3 hours ago</div></div>
                  <span className="badge bg-warning-subtle text-warning">Task</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-4">
          <div className="card border-0 shadow-sm rounded-3 h-100">
            <div className="card-body">
              <h6 className="fw-bold mb-3">Upcoming Follow-ups</h6>
              <ul className="list-group list-group-flush small">
                {tasks.slice(0, 3).map((t) => (
                  <li key={t.id} className="list-group-item px-0 d-flex justify-content-between align-items-center">
                    <div><strong>{t.title}</strong><div className="text-muted">{t.dueDate}</div></div>
                    <span className={`badge ${t.priority === 'High' ? 'bg-danger-subtle text-danger' : 'bg-warning-subtle text-warning'}`}>
                      {t.priority}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-4">
          <div className="card border-0 shadow-sm rounded-3 h-100">
            <div className="card-body">
              <h6 className="fw-bold mb-3">Sales Performance</h6>
              <div style={{ width: '100%', height: 175 }}>
                <ResponsiveContainer>
                  <BarChart data={activeDataset.performanceData}>
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                    <Tooltip formatter={(val) => [`₹${val}L`, 'Closed Sales']} />
                    <Bar dataKey="sales" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
