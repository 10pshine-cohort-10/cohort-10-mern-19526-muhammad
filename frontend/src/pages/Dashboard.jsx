import { useMemo, useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import {
  Plus,
  Search,
  LayoutGrid,
  List,
  SlidersHorizontal,
  FileText,
  Clock3,
} from 'lucide-react';
import NoteCard from '../components/NoteCard';
import { useNotes } from '../context/NotesContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
export default function Dashboard() {
  const { notes, loading, error, refresh, remove } = useNotes();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { searchQuery = '' } = useOutletContext() || {};
  const [search, setSearch] = useState(searchQuery);
  const [view, setView] = useState('grid');
  const [sort, setSort] = useState('newest');
  const filtered = useMemo(
    () =>
      notes
        .filter((n) =>
          `${n.title} ${n.content}`
            .toLowerCase()
            .includes(search.toLowerCase()),
        )
        .sort((a, b) =>
          sort === 'newest'
            ? new Date(b.updatedAt) - new Date(a.updatedAt)
            : new Date(a.updatedAt) - new Date(b.updatedAt),
        ),
    [notes, search, sort],
  );
  const deleteNote = async (note) => {
    if (
      window.confirm(`Delete “${note.title}”? This action cannot be undone.`)
    ) {
      try {
        await remove(note.id);
        toast.success('Note deleted');
      } catch (error) {
        toast.error(error.message);
      }
    }
  };
  return (
    <div className="dashboard-page">
      <div className="welcome-row">
        <div>
          <p className="eyebrow">YOUR PERSONAL WORKSPACE</p>
          <h1>
            Hello, {user?.name?.split(' ')[0] || 'John'} <span>👋</span>
          </h1>
          <p className="page-subtitle">
            Here are your notes. What would you like to capture today?
          </p>
        </div>
      </div>
      <div className="stats-row">
        <div className="stat-card">
          <span className="stat-icon">
            <FileText size={18} />
          </span>
          <div>
            <small>Total notes</small>
            <strong>{notes.length.toString().padStart(2, '0')}</strong>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon stat-icon-soft">
            <Clock3 size={18} />
          </span>
          <div>
            <small>Recently updated</small>
            <strong>
              {notes.length
                ? new Date(
                    [...notes].sort(
                      (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt),
                    )[0].updatedAt,
                  ).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                  })
                : '—'}
            </strong>
          </div>
        </div>
      </div>
      <div className="notes-toolbar">
        <div>
          <h2>
            My Notes <span className="count-pill">{filtered.length}</span>
          </h2>
          <p className="page-subtitle">Your thoughts, all in one place.</p>
        </div>
        <div className="note-controls">
          <label className="inline-search">
            <Search size={16} />
            <input
              placeholder="Search notes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
          <label className="sort-select">
            <SlidersHorizontal size={15} />
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
            </select>
          </label>
          <div className="view-toggle">
            <button
              className={view === 'grid' ? 'chosen' : ''}
              onClick={() => setView('grid')}
              aria-label="Grid view"
            >
              <LayoutGrid size={17} />
            </button>
            <button
              className={view === 'list' ? 'chosen' : ''}
              onClick={() => setView('list')}
              aria-label="List view"
            >
              <List size={17} />
            </button>
          </div>
        </div>
      </div>
      {loading ? (
        <div className="loading-state">Loading your notes...</div>
      ) : error ? (
        <div className="empty-state">
          <h3>Could not load notes</h3>
          <p>{error}</p>
          <button className="primary-button" onClick={refresh}>
            Try again
          </button>
        </div>
      ) : filtered.length ? (
        <div className={`notes-grid ${view === 'list' ? 'list-view' : ''}`}>
          {filtered.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onEdit={(n) => navigate(`/notes/${n.id}`)}
              onDelete={deleteNote}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span>
            <FileText size={28} />
          </span>
          <h3>{search ? 'No matching notes' : 'Your notebook is ready'}</h3>
          <p>
            {search
              ? 'Try a different search term.'
              : 'Create your first note and get your ideas flowing.'}
          </p>
          {!search && (
            <button
              className="primary-button"
              onClick={() => navigate('/notes/new')}
            >
              <Plus size={17} /> Create a note
            </button>
          )}
        </div>
      )}
    </div>
  );
}
