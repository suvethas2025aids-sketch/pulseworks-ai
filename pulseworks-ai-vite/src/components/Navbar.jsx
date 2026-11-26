import { Search, Bell, Settings, Menu, Zap } from 'lucide-react';

export default function Navbar({ onMenuToggle }) {
  const appName = import.meta.env.VITE_APP_NAME || 'PulseWorks AI';

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <button className="hamburger icon-btn" onClick={onMenuToggle} aria-label="Toggle menu">
          <Menu size={20} />
        </button>
        <div className="brand-icon">
          <Zap size={18} />
        </div>
        <span className="brand-name">
          Pulse<span>Works</span> AI
        </span>
      </div>

      <div className="navbar-search">
        <Search size={15} className="search-icon" />
        <input
          type="search"
          placeholder={`Search in ${appName}…`}
          aria-label="Search"
        />
      </div>

      <div className="navbar-actions">
        <button className="icon-btn" aria-label="Notifications">
          <Bell size={18} />
          <span className="notif-badge" />
        </button>
        <button className="icon-btn" aria-label="Settings">
          <Settings size={18} />
        </button>
        <button className="user-menu" aria-label="User menu">
          <div className="avatar">JD</div>
          <div className="user-info">
            <div className="user-name">Jane Doe</div>
            <div className="user-role">Admin</div>
          </div>
        </button>
      </div>
    </header>
  );
}
