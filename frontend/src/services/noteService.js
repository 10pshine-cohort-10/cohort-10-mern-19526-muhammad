import api from './api';
import { read, write, keys, getInitialNotes } from './storage';
const mocks = import.meta.env.VITE_USE_MOCKS === 'true';
const normalize = (note) => ({ ...note, id: note.id || note._id });
const unwrapNote = (result) => normalize(result.data.note);
export const noteService = {
  async uploadImage(file) {
    if (mocks)
      throw new Error(
        'Image uploads require the backend and Cloudinary configuration.',
      );
    const formData = new FormData();
    formData.append('image', file);
    const result = await api.post('/uploads/image', formData, {
      timeout: 60000,
    });
    return result.data.data;
  },
  async list() {
    if (mocks) return read(keys.NOTES_KEY, getInitialNotes());
    const result = await api.get('/notes');
    return result.data.data.notes.map(normalize);
  },
  async get(id) {
    if (mocks) return (await this.list()).find((n) => n.id === id);
    return unwrapNote((await api.get(`/notes/${id}`)).data);
  },
  async create(data) {
    if (!mocks) return unwrapNote((await api.post('/notes', data)).data);
    const notes = await this.list();
    const note = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      color: 'mint',
    };
    write(keys.NOTES_KEY, [note, ...notes]);
    return note;
  },
  async update(id, data) {
    if (!mocks) return unwrapNote((await api.put(`/notes/${id}`, data)).data);
    const notes = (await this.list()).map((n) =>
      n.id === id ? { ...n, ...data, updatedAt: new Date().toISOString() } : n,
    );
    write(keys.NOTES_KEY, notes);
    return notes.find((n) => n.id === id);
  },
  async remove(id) {
    if (!mocks) {
      await api.delete(`/notes/${id}`);
      return;
    }
    write(
      keys.NOTES_KEY,
      (await this.list()).filter((n) => n.id !== id),
    );
  },
};
