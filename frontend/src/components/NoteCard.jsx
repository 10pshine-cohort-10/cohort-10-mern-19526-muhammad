import {
  FileText,
  MoreVertical,
  Pencil,
  Trash2,
  CalendarDays,
} from 'lucide-react';
import { useState } from 'react';
const date = (value) =>
  new Date(value).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
export default function NoteCard({ note, onEdit, onDelete }) {
  const [menu, setMenu] = useState(false);
  const plain = (note.content || '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return (
    <article className="note-card">
      <div className="note-card-top">
        <div className={`note-icon ${note.color || 'mint'}`}>
          <FileText size={22} />
        </div>
        <button
          className="icon-button more-button"
          onClick={() => setMenu(!menu)}
          aria-label="Note actions"
        >
          <MoreVertical size={19} />
        </button>
        {menu && (
          <div className="note-menu">
            <button
              onClick={() => {
                setMenu(false);
                onEdit(note);
              }}
            >
              <Pencil size={14} /> Edit
            </button>
            <button
              className="danger-text"
              onClick={() => {
                setMenu(false);
                onDelete(note);
              }}
            >
              <Trash2 size={14} /> Delete
            </button>
          </div>
        )}
      </div>
      <button className="note-card-body" onClick={() => onEdit(note)}>
        <h3>{note.title}</h3>
        <p>{plain || 'No additional content yet.'}</p>
      </button>
      <div className="note-meta">
        <span>
          <CalendarDays size={13} />
          {date(note.updatedAt)}
        </span>
        <span>
          {new Date(note.updatedAt).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </span>
      </div>
    </article>
  );
}
