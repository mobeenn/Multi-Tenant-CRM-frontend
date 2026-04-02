## Multi-Tenant CRM – React Frontend

A fully modular, production-ready React 19 frontend built using Vite, TailwindCSS, React Router v6, and Context API.
This frontend is prepared for easy integration with a Node.js / Express / MongoDB backend using placeholder API functions.

## 📦 Tech Stack

React 19
Vite
TailwindCSS
React Router v6
Context API (Auth + UI)
Custom Hooks
Reusable Components (Button, Input, Modal, Table, Pagination)
Placeholder API (Ready for backend integration)

## 📁 Project Folder Structure

```bash
src/
│
├── components/
│   ├── Button.jsx
│   ├── Input.jsx
│   ├── Modal.jsx
│   ├── Table.jsx
│   ├── Navbar.jsx
│   └── Sidebar.jsx
│
├── pages/
│   ├── Dashboard.jsx
│   ├── Customers.jsx
│   ├── Notes.jsx
│   ├── ActivityLogs.jsx
│   └── Login.jsx
│
├── context/
│   ├── AuthContext.jsx
│   └── UIContext.jsx
│
├── hooks/
│   ├── useForm.js
│   └── useModal.js
│
├── utils/
│   └── api.js
│
├── styles/
│   └── index.css
│
├── App.jsx
├── index.jsx
```

## 🚀 Features

✔ Authentication
Login page (email + password)
Validation errors
AuthContext for login/logout & user state
Placeholder API ready for backend
✔ Layout
Sidebar navigation (Dashboard, Customers, Notes, Activity Logs)
Top Navbar with user info + logout
Responsive design using TailwindCSS
✔ Dashboard
Summary cards (Total Customers, Total Notes, Total Active Customers)
Loading skeletons
Placeholder stats data
✔ Customers Module
Customer list table
Search (debounced)
Pagination
Create/Edit Customer Modal
Assign Customer Modal
Dummy API functions
Empty + Loading states
✔ Notes Module
Notes list (content, timestamp, createdBy)
Add/Edit/Delete note modal
Reusable Note component
Loading + empty states
✔ Activity Logs Module
Table with Entity Type, Action, Performed By, Timestamp
Pagination
Filters (entityType/action)
Placeholder logs
Reusable Table component
✔ State Management
AuthContext → Handles user, login/logout
UIContext → Handles modals + global loading states

## ⚙️ Installation & Setup

1. Clone the repo

```bash
git clone <https://github.com/mobeenn/Multi-Tenant-CRM-frontend>
cd crm-frontend
```

## 2. Install dependencies

```bash
npm install
```

## 3. Run the project

```bash
npm run dev
```

Vite will start the development server.
