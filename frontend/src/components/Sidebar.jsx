import { NavLink, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  LayoutDashboard,
  FileText,
  UserRound,
  Settings,
  LogOut,
  Leaf,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
export default function Sidebar({ open, onClose }) {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const signOut = async () => {
    await logout();
    toast.success('You have been logged out');
    navigate('/login');
  };
  const links = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/notes', label: 'My Notes', icon: FileText },
    { to: '/profile', label: 'Profile', icon: UserRound },
    { to: '/settings', label: 'Settings', icon: Settings },
  ];
  return (
    <>
      <div
        className={`sidebar-backdrop ${open ? 'show' : ''}`}
        onClick={onClose}
      />
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <button
          className="mobile-close"
          onClick={onClose}
          aria-label="Close menu"
        >
          <X size={19} />
        </button>
        <NavLink to="/dashboard" className="brand" onClick={onClose}>
          <span className="brand-mark">
            <Leaf size={24} />
          </span>
          <span>
            <b>leafnote</b>
            <small>Notes App</small>
          </span>
        </NavLink>
        <div className="nav-label">WORKSPACE</div>
        <nav className="side-nav">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="tip-icon">
            <Leaf size={18} />
          </div>
          <b>Keep growing!</b>
          <p>Your ideas matter. Keep your thoughts organized.</p>
        </div>
        <button className="nav-link logout-link" onClick={signOut}>
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </aside>
    </>
  );
}
