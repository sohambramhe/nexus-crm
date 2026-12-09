import { createContext, useContext, useState, useEffect } from 'react';
import { initialLeads, initialCustomers, initialDeals, initialTasks, initialContacts, initialTeam } from '../data/mockCrmData';

const CrmContext = createContext();

const defaultUser = {
  name: 'Aarav Sharma',
  role: 'Admin',
  email: 'aarav.sharma@nexuscrm.in',
  phone: '+91 98765 43210',
  department: 'Revenue & Sales Ops',
  location: 'Pune, Maharashtra',
  picture: null,
};

export function CrmProvider({ children }) {
  const loadState = (key, fallback) => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : fallback;
    } catch {
      return fallback;
    }
  };

  const [leads, setLeads] = useState(() => loadState('nexus_leads', initialLeads));
  const [customers, setCustomers] = useState(() => loadState('nexus_customers', initialCustomers));
  const [deals, setDeals] = useState(() => loadState('nexus_deals', initialDeals));
  const [tasks, setTasks] = useState(() => loadState('nexus_tasks', initialTasks));
  const [contacts, setContacts] = useState(() => loadState('nexus_contacts', initialContacts));
  const [team, setTeam] = useState(() => loadState('nexus_team', initialTeam));
  const [globalSearch, setGlobalSearch] = useState('');
  const [activePlan, setActivePlan] = useState(() => loadState('nexus_plan', 'Starter'));
  const [currentUser, setCurrentUser] = useState(() => loadState('nexus_user', defaultUser));

  useEffect(() => localStorage.setItem('nexus_leads', JSON.stringify(leads)), [leads]);
  useEffect(() => localStorage.setItem('nexus_customers', JSON.stringify(customers)), [customers]);
  useEffect(() => localStorage.setItem('nexus_deals', JSON.stringify(deals)), [deals]);
  useEffect(() => localStorage.setItem('nexus_tasks', JSON.stringify(tasks)), [tasks]);
  useEffect(() => localStorage.setItem('nexus_plan', JSON.stringify(activePlan)), [activePlan]);
  useEffect(() => localStorage.setItem('nexus_user', JSON.stringify(currentUser)), [currentUser]);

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
    setCurrentUser(defaultUser);
    localStorage.clear();
  };

  return (
    <CrmContext.Provider
      value={{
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