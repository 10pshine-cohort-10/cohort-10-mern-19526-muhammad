import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import DashboardLayout from '../layouts/DashboardLayout';
import { Login, Signup } from '../pages/AuthPages';
import Dashboard from '../pages/Dashboard';
import NoteEditor from '../pages/NoteEditor';
import Profile from '../pages/Profile';
import Settings from '../pages/Settings';
function Protected({ children }) {
  const { user, ready } = useAuth();
  if (!ready) return <div className="screen-loading">Loading Leafnote...</div>;
  return user ? children : <Navigate to="/login" replace />;
}
function Guest({ children }) {
  const { user, ready } = useAuth();
  if (!ready) return <div className="screen-loading">Loading Leafnote...</div>;
  return user ? <Navigate to="/dashboard" replace /> : children;
}
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route
        path="/login"
        element={
          <Guest>
            <Login />
          </Guest>
        }
      />
      <Route
        path="/signup"
        element={
          <Guest>
            <Signup />
          </Guest>
        }
      />
      <Route
        element={
          <Protected>
            <DashboardLayout />
          </Protected>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/notes" element={<Dashboard />} />
        <Route path="/notes/new" element={<NoteEditor />} />
        <Route path="/notes/:id" element={<NoteEditor />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
