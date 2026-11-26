import { useState } from 'react';
import {
  LayoutDashboard, CheckSquare, FolderKanban,
  FileText, Users, Settings, LogOut,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard',    icon: LayoutDashboard, label: 'Dashboard' },
  { id: 'tasks',        icon: CheckSquare,     label: 'My Tasks',           badge: null },
  { id: 'projects',     icon: FolderKanban,    label: 'Projects' },
  { id: 'documents',    icon: FileText,        label: 'Documents' },
  { id: 'team',         icon: Users,           label: 'Team Collaboration' },
];

export default function Sidebar({ isOpen, onClose, taskCount }) {
  const [active, setActive] = useState('dashboard');

  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <span className="sidebar-section-label">Main Menu</span>

        {NAV_ITEMS.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            className={`nav-item ${active === id ? 'active' : ''}`}
            onClick={() => { setActive(id); onClose(); }}
          >
            <Icon size={17} />
            {label}
            {id === 'tasks' && taskCount > 0 && (
              <span className="nav-badge">{taskCount}</span>
            )}
          </button>
        ))}

        <span className="sidebar-section-label" style={{ marginTop: 8 }}>Preferences</span>
        <button
          className={`nav-item ${active === 'settings' ? 'active' : ''}`}
          onClick={() => { setActive('settings'); onClose(); }}
        >
          <Settings size={17} />
          Settings
        </button>

        <div className="sidebar-footer">
          <button className="nav-item" style={{ color: 'var(--danger)' }}>
            <LogOut size={17} />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}
