import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNotes } from '../context/NotesContext';
import {
  Mail,
  CalendarDays,
  ShieldCheck,
  FileText,
  Pencil,
  X,
  Check,
} from 'lucide-react';
import { userService } from '../services/userService';
import toast from 'react-hot-toast';
export default function Profile() {
  const { user, setUser } = useAuth();
  const { notes } = useNotes();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || 'John Doe');
  const [email, setEmail] = useState(user?.email || 'john.doe@example.com');
  const [profile, setProfile] = useState(null);
  const initials = (user?.name || 'John Doe')
    .split(' ')
    .map((x) => x[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
  useEffect(() => {
    userService
      .profile()
      .then(setProfile)
      .catch((error) => toast.error(error.message));
  }, []);
  const save = async (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      toast.error('Enter a valid email address');
      return;
    }
    try {
      const updated = await userService.updateProfile({ name, email });
      setUser(updated);
      setEditing(false);
      toast.success('Profile updated');
    } catch (error) {
      toast.error(error.message);
    }
  };
  return (
    <div className="profile-page">
      <div className="page-heading-row">
        <div>
          <p className="eyebrow">ACCOUNT</p>
          <h1>User Profile</h1>
          <p className="page-subtitle">Manage your personal information.</p>
        </div>
        <button
          className="secondary-button"
          onClick={() => setEditing(!editing)}
        >
          {editing ? <X size={16} /> : <Pencil size={16} />}{' '}
          {editing ? 'Cancel' : 'Edit Profile'}
        </button>
      </div>
      <section className="profile-card">
        <div className="profile-identity">
          <div className="avatar avatar-large">{initials}</div>
          <div className="identity-copy">
            <h2>{user?.name || 'John Doe'}</h2>
            <p>{user?.email || 'john.doe@example.com'}</p>
            <span className="status-pill">
              <i /> Active Account
            </span>
          </div>
        </div>
        {editing ? (
          <form className="profile-edit-form" onSubmit={save}>
            <label className="field">
              <span>Full Name</span>
              <div>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </label>
            <label className="field">
              <span>Email Address</span>
              <div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </label>
            <button className="primary-button">
              <Check size={16} /> Save Changes
            </button>
          </form>
        ) : (
          <div className="profile-details">
            <div>
              <Mail size={18} />
              <span>Email</span>
              <b>{user?.email || 'john.doe@example.com'}</b>
            </div>
            <div>
              <CalendarDays size={18} />
              <span>Member Since</span>
              <b>
                {profile?.createdAt
                  ? new Date(profile.createdAt).toLocaleDateString('en-US', {
                      month: 'long',
                      year: 'numeric',
                    })
                  : '—'}
              </b>
            </div>
            <div>
              <ShieldCheck size={18} />
              <span>Account Type</span>
              <b>Personal</b>
            </div>
            <div>
              <FileText size={18} />
              <span>Total Notes</span>
              <b>{profile?.totalNotes ?? notes.length}</b>
            </div>
          </div>
        )}
      </section>
      <div className="profile-note">
        <span>
          <ShieldCheck size={18} />
        </span>
        <div>
          <b>Your notes are personal</b>
          <p>
            Your workspace is designed to keep your ideas organized and easy to
            find.
          </p>
        </div>
      </div>
    </div>
  );
}
