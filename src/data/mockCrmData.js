export const initialLeads = [
  { id: 'L1', name: 'Vikramaditya Rao', company: 'Zomato Ltd', email: 'vikram@zomato.com', phone: '+91 98201 11223', source: 'Website', status: 'Hot', value: 450000, assignedTo: 'Vedant Bramhe' },
  { id: 'L2', name: 'Ananya Deshmukh', company: 'TCS Digital', email: 'ananya.d@tcs.com', phone: '+91 98202 33445', source: 'Referral', status: 'Warm', value: 820000, assignedTo: 'Priya Deshmukh' },
  { id: 'L3', name: 'Siddharth Malhotra', company: 'Razorpay', email: 'sid@razorpay.com', phone: '+91 98203 55667', source: 'Social Media', status: 'Hot', value: 600000, assignedTo: 'Rohan Patil' },
  { id: 'L4', name: 'Meera Nair', company: 'Swiggy Instamart', email: 'meera@swiggy.in', phone: '+91 98204 77889', source: 'Website', status: 'Cold', value: 310000, assignedTo: 'Sneha Kulkarni' },
  { id: 'L5', name: 'Karan Johar', company: 'Nykaa Retail', email: 'karan@nykaa.com', phone: '+91 98205 99001', source: 'Others', status: 'Warm', value: 540000, assignedTo: 'Vikram Verma' },
];

export const initialCustomers = [
  { id: 'C1', name: 'Infosys BPM', contactPerson: 'Rajeshwari Iyer', email: 'r.iyer@infosys.com', plan: 'Enterprise', totalSpent: 1450000, status: 'Active', joinedDate: '2026-01-15' },
  { id: 'C2', name: 'HDFC Securities', contactPerson: 'Amitabh Kulkarni', email: 'amitabh@hdfcsec.com', plan: 'Pro', totalSpent: 890000, status: 'Active', joinedDate: '2026-02-10' },
  { id: 'C3', name: 'Zerodha Broking', contactPerson: 'Nikhil Menon', email: 'nikhil.m@zerodha.com', plan: 'Enterprise', totalSpent: 1920000, status: 'Active', joinedDate: '2025-11-22' },
  { id: 'C4', name: 'Ola Electric', contactPerson: 'Divya Shetty', email: 'divya@olaelectric.com', plan: 'Starter', totalSpent: 240000, status: 'Renewal Due', joinedDate: '2025-12-05' },
];

export const initialDeals = [
  { id: 'D1', title: 'Cloud CRM Migration', company: 'Zomato Ltd', amount: 450000, stage: 'New Lead', owner: 'Vedant Bramhe', closeDate: '2026-12-20' },
  { id: 'D2', title: 'Annual Analytics Suite', company: 'TCS Digital', amount: 820000, stage: 'Qualified', owner: 'Priya Deshmukh', closeDate: '2026-12-28' },
  { id: 'D3', title: 'Payment Gateway API Sync', company: 'Razorpay', amount: 600000, stage: 'Proposal Sent', owner: 'Rohan Patil', closeDate: '2027-01-05' },
  { id: 'D4', title: 'Enterprise Support License', company: 'Infosys BPM', amount: 1250000, stage: 'Won', owner: 'Vedant Bramhe', closeDate: '2026-12-01' },
  { id: 'D5', title: 'Marketing Automation Pack', company: 'Nykaa Retail', amount: 540000, stage: 'Proposal Sent', owner: 'Vikram Verma', closeDate: '2027-01-12' },
];

export const initialTasks = [
  { id: 'T1', title: 'Call with Zomato', client: 'Zomato Ltd', dueDate: 'Today, 4:00 PM', priority: 'High', completed: false },
  { id: 'T2', title: 'Send proposal to TCS', client: 'TCS Digital', dueDate: 'Tomorrow, 11:00 AM', priority: 'Medium', completed: false },
  { id: 'T3', title: 'Product demo - Razorpay', client: 'Razorpay', dueDate: 'Tomorrow, 3:30 PM', priority: 'Medium', completed: false },
  { id: 'T4', title: 'Contract renewal follow-up', client: 'Ola Electric', dueDate: '12 Dec, 2:00 PM', priority: 'High', completed: true },
];

export const initialContacts = [
  { id: 'CT1', name: 'Vikramaditya Rao', role: 'VP Engineering', company: 'Zomato Ltd', email: 'vikram@zomato.com', phone: '+91 98201 11223', city: 'Gurugram' },
  { id: 'CT2', name: 'Ananya Deshmukh', role: 'Procurement Head', company: 'TCS Digital', email: 'ananya.d@tcs.com', phone: '+91 98202 33445', city: 'Mumbai' },
  { id: 'CT3', name: 'Siddharth Malhotra', role: 'Product Lead', company: 'Razorpay', email: 'sid@razorpay.com', phone: '+91 98203 55667', city: 'Bengaluru' },
  { id: 'CT4', name: 'Rajeshwari Iyer', role: 'Director IT', company: 'Infosys BPM', email: 'r.iyer@infosys.com', phone: '+91 98204 11998', city: 'Pune' },
];

export const initialTeam = [
  { id: 'U1', name: 'Vedant Bramhe', email: 'aarav@nexuscrm.in', role: 'Admin', dealsClosed: 28, revenue: 1850000, status: 'Online' },
  { id: 'U2', name: 'Priya Deshmukh', email: 'priya@nexuscrm.in', role: 'Sales Manager', dealsClosed: 22, revenue: 1420000, status: 'Online' },
  { id: 'U3', name: 'Rohan Patil', email: 'rohan@nexuscrm.in', role: 'Sales Rep', dealsClosed: 19, revenue: 980000, status: 'In Meeting' },
  { id: 'U4', name: 'Sneha Kulkarni', email: 'sneha@nexuscrm.in', role: 'Sales Rep', dealsClosed: 15, revenue: 600000, status: 'Offline' },
];

export const dashboardRangeDatasets = {
  '30d': {
    label: 'Last 30 Days',
    leadsBonus: 1245,
    leadsGrowth: '+12%',
    customersBonus: 838,
    customersGrowth: '+8%',
    dealsBonus: 315,
    dealsGrowth: '+15%',
    revenueMultiplier: 1,
    revenueGrowth: '+24%',
    revenueTrend: [
      { date: 'Apr 1', value: 18 }, { date: 'Apr 5', value: 21 },
      { date: 'Apr 8', value: 26 }, { date: 'Apr 12', value: 25 },
      { date: 'Apr 15', value: 30 }, { date: 'Apr 18', value: 24 },
      { date: 'Apr 22', value: 28 }, { date: 'Apr 26', value: 30.5 },
      { date: 'Apr 30', value: 32.8 },
    ],
    sourceData: [
      { name: 'Website', value: 40, color: '#2563eb' },
      { name: 'Social Media', value: 30, color: '#7c3aed' },
      { name: 'Referral', value: 20, color: '#10b981' },
      { name: 'Others', value: 10, color: '#f59e0b' },
    ],
    performanceData: [
      { name: 'Aarav', sales: 85, fill: '#2563eb' },
      { name: 'Priya', sales: 72, fill: '#7c3aed' },
      { name: 'Rohan', sales: 68, fill: '#10b981' },
      { name: 'Sneha', sales: 54, fill: '#f59e0b' },
      { name: 'Vikram', sales: 48, fill: '#f43f5e' },
    ],
  },
  '90d': {
    label: 'Last 90 Days',
    leadsBonus: 3680,
    leadsGrowth: '+19%',
    customersBonus: 2410,
    customersGrowth: '+14%',
    dealsBonus: 890,
    dealsGrowth: '+21%',
    revenueMultiplier: 2.8,
    revenueGrowth: '+31%',
    revenueTrend: [
      { date: 'Feb W1', value: 22 }, { date: 'Feb W3', value: 29 },
      { date: 'Mar W1', value: 35 }, { date: 'Mar W3', value: 41 },
      { date: 'Apr W1', value: 46 }, { date: 'Apr W3', value: 58 },
      { date: 'Apr W4', value: 64.5 },
    ],
    sourceData: [
      { name: 'Website', value: 45, color: '#2563eb' },
      { name: 'Social Media', value: 25, color: '#7c3aed' },
      { name: 'Referral', value: 22, color: '#10b981' },
      { name: 'Others', value: 8, color: '#f59e0b' },
    ],
    performanceData: [
      { name: 'Aarav', sales: 210, fill: '#2563eb' },
      { name: 'Priya', sales: 185, fill: '#7c3aed' },
      { name: 'Rohan', sales: 162, fill: '#10b981' },
      { name: 'Sneha', sales: 140, fill: '#f59e0b' },
      { name: 'Vikram', sales: 118, fill: '#f43f5e' },
    ],
  },
  '6m': {
    label: 'Last 6 Months',
    leadsBonus: 7420,
    leadsGrowth: '+28%',
    customersBonus: 4920,
    customersGrowth: '+22%',
    dealsBonus: 1740,
    dealsGrowth: '+29%',
    revenueMultiplier: 5.4,
    revenueGrowth: '+42%',
    revenueTrend: [
      { date: 'Nov', value: 24 }, { date: 'Dec', value: 31 },
      { date: 'Jan', value: 29 }, { date: 'Feb', value: 38 },
      { date: 'Mar', value: 44 }, { date: 'Apr', value: 52.4 },
    ],
    sourceData: [
      { name: 'Website', value: 38, color: '#2563eb' },
      { name: 'Social Media', value: 28, color: '#7c3aed' },
      { name: 'Referral', value: 26, color: '#10b981' },
      { name: 'Others', value: 8, color: '#f59e0b' },
    ],
    performanceData: [
      { name: 'Aarav', sales: 420, fill: '#2563eb' },
      { name: 'Priya', sales: 390, fill: '#7c3aed' },
      { name: 'Rohan', sales: 345, fill: '#10b981' },
      { name: 'Sneha', sales: 295, fill: '#f59e0b' },
      { name: 'Vikram', sales: 260, fill: '#f43f5e' },
    ],
  },
};
