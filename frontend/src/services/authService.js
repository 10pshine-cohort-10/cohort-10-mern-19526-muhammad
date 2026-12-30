import api from './api';
import { read, write, keys } from './storage';
const mocks = import.meta.env.VITE_USE_MOCKS === 'true';
const unwrapUser = (result) => result.data.user;
export const authService = {
  async login({ email, password }) {
    if (mocks) {
      const users = read(keys.USERS_KEY, []);
      const user = users.find(
        (u) =>
          u.email.toLowerCase() === email.toLowerCase() &&
          u.password === password,
      );
      if (
        !user &&
        !(email === 'john.doe@example.com' && password === 'password123')
      )
        throw new Error('Email or password is incorrect.');
      const session = user || {
        id: 'demo-user',
        name: 'John Doe',
        email: 'john.doe@example.com',
      };
      write(keys.SESSION_KEY, session);
      return session;
    }
    return unwrapUser(
      (await api.post('/auth/login', { email, password })).data,
    );
  },
  async signup({ name, email, password, confirm }) {
    if (mocks) {
      const users = read(keys.USERS_KEY, []);
      if (users.some((u) => u.email.toLowerCase() === email.toLowerCase()))
        throw new Error('An account with this email already exists.');
      const user = { id: crypto.randomUUID(), name, email, password };
      write(keys.USERS_KEY, [...users, user]);
      write(keys.SESSION_KEY, user);
      return user;
    }
    return unwrapUser(
      (
        await api.post('/auth/register', {
          fullName: name,
          email,
          password,
          confirmPassword: confirm,
        })
      ).data,
    );
  },
  async logout() {
    if (!mocks) await api.post('/auth/logout');
    localStorage.removeItem(keys.SESSION_KEY);
    localStorage.removeItem('leafnote_token');
  },
  async currentUser() {
    if (mocks) return read(keys.SESSION_KEY, null);
    try {
      return unwrapUser((await api.get('/auth/me')).data);
    } catch (error) {
      if (
        error.message === 'Authentication required' ||
        error.message === 'Invalid or expired authentication'
      )
        return null;
      throw error;
    }
  },
};
