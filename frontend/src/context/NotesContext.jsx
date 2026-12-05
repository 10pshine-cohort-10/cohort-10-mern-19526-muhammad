import { createContext, useContext, useEffect, useState } from 'react';
import { noteService } from '../services/noteService';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';
const NotesContext = createContext(null);
export function NotesProvider({ children }) {
  const { user, ready } = useAuth();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const refresh = async () => {
    if (!user) {
      setNotes([]);
      setLoading(false);
      setError('');
      return;
    }
    setLoading(true);
    setError('');
    try {
      setNotes(await noteService.list());
    } catch (cause) {
      setError(cause.message);
      throw cause;
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (ready)
      refresh().catch((cause) => {
        if (user) toast.error(cause.message);
      });
  }, [ready, user?.id]);
  const create = async (data) => {
    const n = await noteService.create(data);
    setNotes((prev) => [n, ...prev]);
    return n;
  };
  const update = async (id, data) => {
    const n = await noteService.update(id, data);
    setNotes((prev) => prev.map((x) => (x.id === id ? n : x)));
    return n;
  };
  const remove = async (id) => {
    await noteService.remove(id);
    setNotes((prev) => prev.filter((x) => x.id !== id));
  };
  return (
    <NotesContext.Provider
      value={{ notes, loading, error, refresh, create, update, remove }}
    >
      {children}
    </NotesContext.Provider>
  );
}
export const useNotes = () => useContext(NotesContext);
