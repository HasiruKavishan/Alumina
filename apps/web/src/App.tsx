import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import Dashboard, { OverviewPage, PlaceholderPage } from './components/Dashboard'
import Login from './components/Login'

function App() {
  return (
    <>
      {/* <Toaster position="top-right" /> */}

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        {/* Dashboard shell — Outlet renders child routes */}
        <Route path="/dashboard" element={<Dashboard />}>
          <Route index element={<OverviewPage />} />
          <Route path="analytics" element={<PlaceholderPage title="Analytics" />} />
          <Route path="customers" element={<PlaceholderPage title="Customers" />} />
          <Route path="projects" element={<PlaceholderPage title="Projects" />} />
          <Route path="reports" element={<PlaceholderPage title="Reports" />} />
          <Route path="settings" element={<PlaceholderPage title="Settings" />} />
          <Route path="help" element={<PlaceholderPage title="Help & Docs" />} />
        </Route>

        {/* Catch-all → redirect to dashboard */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </>
  );
}

export default App
