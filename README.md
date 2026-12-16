# Nexus CRM - Sales & Customer Management Dashboard

A responsive B2B Customer Relationship Management (CRM) web application built with **React 18**, **Bootstrap 5**, **React Router v6**, **Context API**, **Recharts**, and **Google OAuth 2.0**.

**Live Demo:** https://nexus-crm-react.vercel.app

## Key Features
- **Authentication & Entry Flow:** Default Sign Up landing page with Google OAuth 2.0 sign-in, email login, instant demo login, protected routes, and custom 404 error handling.
- **Interactive Analytics Dashboard:** Real-time KPI cards (Total Leads, Customers, Active Deals, Revenue) with 30-day, 90-day, and 6-month filterable charts powered by Recharts.
- **Leads & Customer Management:** Add, filter (Hot/Warm/Cold), delete, and convert qualified leads directly into active customers.
- **Kanban Deals Pipeline:** Visual deal tracking across stages (*New Lead*, *Qualified*, *Proposal Sent*, *Won*) with stage-to-stage movement.
- **Tasks, Contacts & Team Modules:** Follow-up task tracker with completion toggles, stakeholder directory, team quota overview, and CSV report export.
- **Persistent State:** Automatic data persistence using browser localStorage with one-click demo data reset in Settings.

## Tech Stack
- **Frontend:** React.js (Vite), JavaScript (ES6+), Bootstrap 5, CSS3, Lucide Icons
- **Routing & State:** React Router DOM v6, React Context API, LocalStorage API
- **Authentication & Charts:** @react-oauth/google (Google OAuth 2.0), Recharts
- **Deployment:** Vercel (with SPA vercel.json routing rewrites)

## Run Locally
1. git clone https://github.com/sohambramhe/nexus-crm.git
2. cd nexus-crm
3. npm install
4. npm run dev
