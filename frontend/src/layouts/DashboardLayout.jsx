import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { Menu, Search, Bell, ChevronDown, Leaf } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';
export default function DashboardLayout() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();
  return (
    <div className="app-shell">
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <main className="main-shell">
        <header className="topbar">
          <button
            className="icon-button mobile-menu"
            onClick={() => setOpen(true)}
          >
            <Menu size={20} />
          </button>
          <div className="top-search">
            <Search size={17} />
            <input
              placeholder="Search notes..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) =>
                e.key === 'Enter' &&
                navigate(`/notes?q=${encodeURIComponent(query)}`)
              }
            />
          </div>
          <div className="top-actions">
            <button
              className="icon-button notification"
              aria-label="Notifications"
            >
              <Bell size={18} />
              <i />
            </button>
            <button className="user-menu" onClick={() => navigate('/profile')}>
              <span className="avatar avatar-small">
                {(user?.name || 'JD')
                  .split(' ')
                  .map((x) => x[0])
                  .slice(0, 2)
                  .join('')
                  .toUpperCase()}
              </span>
              <span className="user-menu-name">{user?.name || 'John Doe'}</span>
              <ChevronDown size={14} />
            </button>
          </div>
        </header>
        <div className="page-content">
          <Outlet context={{ searchQuery: query }} />
        </div>
        <footer className="app-footer">
          <span>
            <Leaf size={13} /> leafnote
          </span>
          <span>Make room for your ideas.</span>
        </footer>
      </main>
    </div>
  );
}
