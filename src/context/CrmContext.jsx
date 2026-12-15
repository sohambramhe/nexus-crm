import { createContext, useContext, useState, useEffect } from 'react';
import { initialLeads, initialCustomers, initialDeals, initialTasks, initialContacts, initialTeam } from '../data/mockCrmData';

const CrmContext = createContext();

const defaultUser = {
  name: 'Vedant Bramhe',
  role: 'Admin',
  email: 'vedantbramhe@nexuscrm.in',
  phone: '+91 98765 43210',
  department: 'Revenue & Sales Ops',
  location: 'Pune, Maharashtra',
  lastLogin: 'Today, 09:45 AM',
};

export function CrmProvider({ children }) {
  const loadState = (key, fallback) => {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  };

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('nexus_auth') === 'true';
  });

  const [leads, setLeads] = useState(() => loadState('nexus_leads', initialLeads));
  const [customers, setCustomers] = useState(() => loadState('nexus_customers', initialCustomers));
  const [deals, setDeals] = useState(() => loadState('nexus_deals', initialDeals));
  const [tasks, setTasks] = useState(() => loadState('nexus_tasks', initialTasks));
  const [contacts, setContacts] = useState(() => loadState('nexus_contacts', initialContacts));
  const [team, setTeam] = useState(() => loadState('nexus_team', initialTeam));
  const [globalSearch, setGlobalSearch] = useState('');
  const [activePlan, setActivePlan] = useState('Starter');
  const [currentUser, setCurrentUser] = useState(() => loadState('nexus_user', defaultUser));

  useEffect(() => localStorage.setItem('nexus_leads', JSON.stringify(leads)), [leads]);
  useEffect(() => localStorage.setItem('nexus_customers', JSON.stringify(customers)), [customers]);
  useEffect(() => localStorage.setItem('nexus_deals', JSON.stringify(deals)), [deals]);
  useEffect(() => localStorage.setItem('nexus_tasks', JSON.stringify(tasks)), [tasks]);
  useEffect(() => localStorage.setItem('nexus_user', JSON.stringify(currentUser)), [currentUser]);
  useEffect(() => localStorage.setItem('nexus_auth', isAuthenticated ? 'true' : 'false'), [isAuthenticated]);

  const signupUser = ({ name, email, company }) => {
    const updatedUser = {
      ...defaultUser,
      name: name?.trim() || 'Soham Bramhe',
      email: email?.trim() || 'sohambramhe010@gmail.com',
      department: company?.trim() ? `${company.trim()} · Sales Ops` : 'Revenue & Sales Ops',
      lastLogin: 'Just now',
    };
    setCurrentUser(updatedUser);
    setIsAuthenticated(true);
  };

  const loginUser = ({ email }) => {
    const updatedUser = {
      ...currentUser,
      email: email?.trim() || currentUser.email,
      lastLogin: 'Just now',
    };
    setCurrentUser(updatedUser);
    setIsAuthenticated(true);
  };

  const demoLogin = () => {
    setCurrentUser(defaultUser);
    setIsAuthenticated(true);
  };

  const logoutUser = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('nexus_auth');
  };

  const addLead = (lead) => setLeads([{ ...lead, id: `L${Date.now()}` }, ...leads]);
  const deleteLead = (id) => setLeads(leads.filter((l) => l.id !== id));

  const convertLeadToCustomer = (lead) => {
    const newCustomer = {
      id: `C${Date.now()}`,
      name: lead.company,
      contactPerson: lead.name,
      email: lead.email,
      plan: 'Pro',
      totalSpent: Number(lead.value) || 100000,
      status: 'Active',
      joinedDate: new Date().toISOString().split('T')[0],
    };
    setCustomers([newCustomer, ...customers]);
    deleteLead(lead.id);
  };

  const moveDealStage = (dealId, newStage) => {
    setDeals(deals.map((d) => (d.id === dealId ? { ...d, stage: newStage } : d)));
  };

  const addDeal = (deal) => setDeals([{ ...deal, id: `D${Date.now()}` }, ...deals]);

  const toggleTask = (taskId) => {
    setTasks(tasks.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t)));
  };

  const addTask = (task) => setTasks([{ ...task, id: `T${Date.now()}`, completed: false }, ...tasks]);
  const addContact = (contact) => setContacts([{ ...contact, id: `CT${Date.now()}` }, ...contacts]);

  const resetAllData = () => {
    setLeads(initialLeads);
    setCustomers(initialCustomers);
    setDeals(initialDeals);
    setTasks(initialTasks);
    setContacts(initialContacts);
    setTeam(initialTeam);
    setActivePlan('Starter');
    localStorage.removeItem('nexus_leads');
    localStorage.removeItem('nexus_customers');
    localStorage.removeItem('nexus_deals');
    localStorage.removeItem('nexus_tasks');
  };

  return (
    <CrmContext.Provider
      value={{
        isAuthenticated, signupUser, loginUser, demoLogin, logoutUser,
        leads, addLead, deleteLead, convertLeadToCustomer,
        customers, deals, moveDealStage, addDeal,
        tasks, toggleTask, addTask,
        contacts, addContact,
        team, setTeam,
        globalSearch, setGlobalSearch,
        currentUser, setCurrentUser,
        activePlan, setActivePlan,
        resetAllData,
      }}
    >
      {children}
    </CrmContext.Provider>
  );
}

export const useCrm = () => useContext(CrmContext);
