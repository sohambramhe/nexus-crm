import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { googleLogout } from '@react-oauth/google';
import {
  LayoutDashboard, Users, Building2, Kanban, CheckSquare,
  Contact, BarChart3, ShieldCheck, Settings, Search, Bell, Rocket,
  Menu, X, Mail, Phone, MapPin, Shield, CheckCircle2, LogOut
} from 'lucide-react';
import { useCrm } from '../../context/CrmContext';

export default function AppLayout() {
  const { tasks, globalSearch, setGlobalSearch, currentUser, activePlan } = useCrm();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const navigate = useNavigate();

  const pendingTasks = tasks.filter((t) => !t.completed);
  const initials = currentUser.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  const handleLogout = () => {
    try {
      googleLogout();
    } catch (e) {
      // Ignore if logged in via demo/email
    }
    navigate('/auth');
  };

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { path: '/leads', label: 'Leads', icon: <Users size={18} /> },
    { path: '/customers', label: 'Customers', icon: <Building2 size={18} /> },
    { path: '/pipeline', label: 'Deals / Pipeline', icon: <Kanban size={18} /> },
    { path: '/tasks', label: 'Tasks & Follow-ups', icon: <CheckSquare size={18} />, badge: pendingTasks.length },
    { path: '/contacts', label: 'Contacts', icon: <Contact size={18} /> },
    { path: '/reports', label: 'Reports & Analytics', icon: <BarChart3 size={18} /> },
    { path: '/team', label: 'Team Management', icon: <ShieldCheck size={18} /> },
    { path: '/settings', label: 'Settings', icon: <Settings size={18} /> },
  ];

  const notifications = [
    { id: 1, text: 'Priya Sharma added Zomato Ltd as a Hot Lead', time: '2 mins ago', unread: true },
    { id: 2, text: 'Deal "Enterprise Support" marked as Won (₹12.5L)', time: '1 hour ago', unread: true },
    { id: 3, text: 'Follow-up reminder: Call with Zomato at 4:00 PM', time: '3 hours ago', unread: false },
  ];

  return (
    <div className="d-flex">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && <div className="sidebar-backdrop d-lg-none" onClick={() => setSidebarOpen(false)} />}

      {/* Left Dark Sidebar */}
      <aside className={`nexus-sidebar d-flex flex-column p-3 ${sidebarOpen ? 'show' : ''}`}>
        <div className="d-flex align-items-center justify-content-between px-2 mb-4">
          <div className="d-flex align-items-center gap-2">
            <div className="bg-primary text-white fw-bold rounded-2 d-flex align-items-center justify-content-center" style={{ width: 32, height: 32 }}>
              N
            </div>
            <span className="fs-5 fw-bold text-white">Nexus CRM</span>
          </div>
          <button className="btn btn-sm text-white d-lg-none p-1" onClick={() => setSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <nav className="nav flex-column flex-grow-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              className="nav-link d-flex align-items-center justify-content-between"
            >
              <span className="d-flex align-items-center gap-2">
                {item.icon} {item.label}
              </span>
              {item.badge > 0 && (
                <span className="badge bg-danger rounded-pill" style={{ fontSize: '0.7rem' }}>
                  {item.badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Upgrade Plan Card */}
        <div className="upgrade-box p-3 text-center my-3">
          <Rocket size={24} className="text-info mb-2" />
          <h6 className="text-white fw-semibold mb-1" style={{ fontSize: '0.85rem' }}>Grow Your Business</h6>
          <p className="text-secondary mb-2" style={{ fontSize: '0.72rem' }}>
            Current: <span className="text-info fw-semibold">{activePlan}</span> · Turn more leads into customers.
          </p>
          <button
            className="btn btn-primary btn-sm w-100 rounded-pill"
            onClick={() => {
              setSidebarOpen(false);
              navigate('/upgrade');
            }}
          >
            Upgrade Plan
          </button>
        </div>

        {/* Admin Profile Trigger (Click to view Admin info) */}
        <div
          className="admin-profile-trigger d-flex align-items-center gap-2 pt-2 border-top border-secondary"
          onClick={() => setShowAdminModal(true)}
          title="Click to view Admin details"
        >
          {currentUser.picture ? (
            <img
              src={currentUser.picture}
              alt={currentUser.name}
              className="rounded-circle object-fit-cover flex-shrink-0"
              style={{ width: 36, height: 36 }}
            />
          ) : (
            <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center fw-bold flex-shrink-0" style={{ width: 36, height: 36 }}>
              {currentUser.name.charAt(0)}
            </div>
          )}
          <div className="overflow-hidden">
            <div className="text-white fw-semibold text-truncate" style={{ fontSize: '0.85rem' }}>{currentUser.name}</div>
            <div className="text-info d-flex align-items-center gap-1" style={{ fontSize: '0.72rem' }}>
              {currentUser.role} · View Info
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-grow-1 d-flex flex-column min-vh-100 w-100">
        {/* Top White Header */}
        <header className="bg-white border-bottom px-3 px-md-4 py-2 d-flex justify-content-between align-items-center sticky-top gap-2">
          <div className="d-flex align-items-center gap-2 flex-grow-1">
            <button className="btn btn-light btn-sm d-lg-none" onClick={() => setSidebarOpen(true)}>
              <Menu size={20} />
            </button>

            <div className="input-group" style={{ maxWidth: 420 }}>
              <span className="input-group-text bg-light border-end-0 text-muted">
                <Search size={16} />
              </span>
              <input
                type="text"
                className="form-control bg-light border-start-0 form-control-sm"
                placeholder="Search leads, customers, deals..."
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="d-flex align-items-center gap-3">
            {/* Bell Icon with Hover Notification Card */}
            <div className="hover-dropdown-wrapper">
              <button className="btn btn-light btn-sm position-relative rounded-circle p-2">
                <Bell size={18} />
                <span className="position-absolute top-0 start-100 translate-middle p-1 bg-danger border border-light rounded-circle"></span>
              </button>

              <div className="hover-dropdown-card p-3">
                <div className="d-flex justify-content-between align-items-center border-bottom pb-2 mb-2">
                  <span className="fw-bold small">Notifications</span>
                  <span className="badge bg-primary-subtle text-primary rounded-pill">2 New</span>
                </div>
                <div className="d-flex flex-column gap-2">
                  {notifications.map((n) => (
                    <div key={n.id} className={`p-2 rounded-2 small ${n.unread ? 'bg-light' : ''}`}>
                      <div className="fw-medium text-dark" style={{ fontSize: '0.78rem' }}>{n.text}</div>
                      <div className="text-muted" style={{ fontSize: '0.7rem' }}>{n.time}</div>
                    </div>
                  ))}
                </div>
                <button
                  className="btn btn-link btn-sm w-100 text-decoration-none mt-2 p-0"
                  onClick={() => navigate('/tasks')}
                >
                  View all tasks & alerts
                </button>
              </div>
            </div>

            {/* User Avatar (Google Photo or AS Initials) with Hover Profile Card */}
            <div className="hover-dropdown-wrapper">
              {currentUser.picture ? (
                <img
                  src={currentUser.picture}
                  alt={currentUser.name}
                  className="rounded-circle object-fit-cover border"
                  style={{ width: 35, height: 35, cursor: 'pointer' }}
                />
              ) : (
                <div
                  className="rounded-circle bg-dark text-white d-flex align-items-center justify-content-center fw-bold"
                  style={{ width: 35, height: 35, fontSize: '0.85rem', cursor: 'pointer' }}
                >
                  {initials}
                </div>
              )}

              <div className="hover-dropdown-card p-3">
                <div className="d-flex align-items-center gap-2 border-bottom pb-3 mb-2">
                  {currentUser.picture ? (
                    <img
                      src={currentUser.picture}
                      alt={currentUser.name}
                      className="rounded-circle object-fit-cover"
                      style={{ width: 42, height: 42 }}
                    />
                  ) : (
                    <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center fw-bold" style={{ width: 42, height: 42 }}>
                      {initials}
                    </div>
                  )}
                  <div className="overflow-hidden">
                    <div className="fw-bold text-truncate">{currentUser.name}</div>
                    <div className="text-muted small text-truncate">{currentUser.email}</div>
                  </div>
                </div>

                <div className="small d-flex justify-content-between py-1">
                  <span className="text-muted">Role:</span>
                  <span className="badge bg-primary-subtle text-primary">{currentUser.role}</span>
                </div>
                <div className="small d-flex justify-content-between py-1 mb-2">
                  <span className="text-muted">Active Plan:</span>
                  <span className="fw-semibold text-success">{activePlan}</span>
                </div>

                <div className="d-flex gap-2 pt-2 border-top">
                  <button className="btn btn-outline-primary btn-sm flex-grow-1" onClick={() => setShowAdminModal(true)}>
                    Profile
                  </button>
                  <button className="btn btn-light btn-sm flex-grow-1" onClick={() => navigate('/settings')}>
                    Settings
                  </button>
                  <button className="btn btn-outline-danger btn-sm flex-grow-1 d-flex align-items-center justify-content-center gap-1" onClick={handleLogout}>
                    <LogOut size={13} /> Logout
                  </button>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Active Page Content */}
        <main className="p-3 p-md-4 flex-grow-1">
          <Outlet />
        </main>
      </div>

      {/* Admin Profile Information Modal */}
      {showAdminModal && (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(15, 23, 42, 0.6)' }} onClick={() => setShowAdminModal(false)}>
          <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content border-0 shadow-lg rounded-4">
              <div className="modal-header border-bottom-0 pb-0">
                <h5 className="modal-title fw-bold">User & Admin Profile</h5>
                <button type="button" className="btn-close" onClick={() => setShowAdminModal(false)}></button>
              </div>
              <div className="modal-body p-4">
                <div className="d-flex align-items-center gap-3 mb-4 p-3 bg-light rounded-3">
                  {currentUser.picture ? (
                    <img
                      src={currentUser.picture}
                      alt={currentUser.name}
                      className="rounded-circle object-fit-cover"
                      style={{ width: 56, height: 56 }}
                    />
                  ) : (
                    <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center fw-bold fs-4" style={{ width: 56, height: 56 }}>
                      {initials}
                    </div>
                  )}
                  <div>
                    <h5 className="fw-bold mb-1">{currentUser.name}</h5>
                    <span className="badge bg-primary me-2">{currentUser.role}</span>
                    <span className="badge bg-success-subtle text-success">Verified Account</span>
                  </div>
                </div>

                <div className="d-flex flex-column gap-2 small mb-4">
                  <div className="d-flex align-items-center gap-2"><Mail size={16} className="text-muted" /> <strong>Email:</strong> {currentUser.email}</div>
                  <div className="d-flex align-items-center gap-2"><Phone size={16} className="text-muted" /> <strong>Phone:</strong> {currentUser.phone}</div>
                  <div className="d-flex align-items-center gap-2"><Shield size={16} className="text-muted" /> <strong>Department:</strong> {currentUser.department}</div>
                  <div className="d-flex align-items-center gap-2"><MapPin size={16} className="text-muted" /> <strong>Location:</strong> {currentUser.location}</div>
                </div>

                <h6 className="fw-bold small text-uppercase text-muted mb-2">Role Permissions</h6>
                <div className="row g-2 small">
                  {['Manage All Leads & Deals', 'Team Role Assignment', 'Export Financial Reports', 'Billing & Plan Control'].map((perm, idx) => (
                    <div className="col-6 d-flex align-items-center gap-1 text-success" key={idx}>
                      <CheckCircle2 size={14} /> <span>{perm}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="modal-footer border-top-0">
                <button className="btn btn-light btn-sm" onClick={() => setShowAdminModal(false)}>Close</button>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    setShowAdminModal(false);
                    navigate('/settings');
                  }}
                >
                  Edit Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}