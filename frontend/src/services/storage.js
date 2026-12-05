const USERS_KEY = 'leafnote_users';
const SESSION_KEY = 'leafnote_session';
const NOTES_KEY = 'leafnote_notes';

export const read = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};
export const write = (key, value) =>
  localStorage.setItem(key, JSON.stringify(value));
export const keys = { USERS_KEY, SESSION_KEY, NOTES_KEY };

const demoNotes = [
  {
    id: 'n1',
    title: 'Project Ideas',
    content:
      '<p>Build a real-time collaboration tool using the MERN stack.</p><ul><li>User authentication</li><li>Live updates</li><li>Export and import notes</li></ul>',
    createdAt: '2026-11-28T10:30:00.000Z',
    updatedAt: '2026-11-29T10:30:00.000Z',
    color: 'mint',
  },
  {
    id: 'n2',
    title: 'Shopping List',
    content: '<p>Milk, Bread, Eggs, Fruits, Coffee and a few essentials.</p>',
    createdAt: '2026-11-27T15:15:00.000Z',
    updatedAt: '2026-11-27T15:15:00.000Z',
    color: 'sand',
  },
  {
    id: 'n3',
    title: 'Meeting Notes',
    content:
      '<p>Discuss project roadmap and milestones with the team.</p><ul><li>Review current progress</li><li>Confirm next sprint goals</li></ul>',
    createdAt: '2026-11-25T09:45:00.000Z',
    updatedAt: '2026-11-26T14:45:00.000Z',
    color: 'sage',
  },
  {
    id: 'n4',
    title: 'Travel Plans',
    content:
      '<p>Plan a short break. Research places to visit, accommodation and transport.</p>',
    createdAt: '2026-11-22T11:20:00.000Z',
    updatedAt: '2026-11-22T11:20:00.000Z',
    color: 'sky',
  },
];
export function getInitialNotes() {
  return read(NOTES_KEY, demoNotes);
}
