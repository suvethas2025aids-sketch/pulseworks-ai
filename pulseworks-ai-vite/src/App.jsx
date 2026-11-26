import { useState } from 'react';
import SystemBanner from './components/SystemBanner';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import './styles/global.css';
import './styles/dashboard.css';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-shell">
      <SystemBanner />
      <Navbar onMenuToggle={() => setSidebarOpen(o => !o)} />
      <div className="layout">
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        <Dashboard />
      </div>
    </div>
  );
}
