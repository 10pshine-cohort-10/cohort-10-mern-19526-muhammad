import { useState } from 'react';
import { Bell, Lock, Palette, Check } from 'lucide-react';
import toast from 'react-hot-toast';
export default function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [compact, setCompact] = useState(false);
  return (
    <div className="settings-page">
      <div className="page-heading-row">
        <div>
          <p className="eyebrow">PREFERENCES</p>
          <h1>Settings</h1>
          <p className="page-subtitle">Customize your Leafnote experience.</p>
        </div>
      </div>
      <section className="settings-card">
        <div className="settings-row">
          <span className="settings-icon">
            <Bell size={19} />
          </span>
          <div>
            <b>Notifications</b>
            <p>Receive reminders and product updates.</p>
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={notifications}
              onChange={(e) => setNotifications(e.target.checked)}
            />
            <span />
          </label>
        </div>
        <div className="settings-row">
          <span className="settings-icon">
            <Palette size={19} />
          </span>
          <div>
            <b>Compact note cards</b>
            <p>Use a denser layout to see more notes at once.</p>
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={compact}
              onChange={(e) => setCompact(e.target.checked)}
            />
            <span />
          </label>
        </div>
        <div className="settings-row">
          <span className="settings-icon">
            <Lock size={19} />
          </span>
          <div>
            <b>Password & security</b>
            <p>
              Password management will be available after backend integration.
            </p>
          </div>
          <button
            className="secondary-button small"
            onClick={() =>
              toast('Connect the backend to manage your password.')
            }
          >
            Learn more
          </button>
        </div>
      </section>
      <p className="settings-foot">
        <Check size={14} /> Your preferences are applied for this session.
      </p>
    </div>
  );
}
