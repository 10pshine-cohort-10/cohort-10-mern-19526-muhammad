import api from './api';
import { read, write, keys } from './storage';
const mocks = import.meta.env.VITE_USE_MOCKS === 'true';
const mapUser = (user) => ({
  ...user,
  name: user.name || user.fullName,
  id: user.id || user._id,
});
export const userService = {
  async profile() {
    if (mocks)
      return read(keys.SESSION_KEY, {
        name: 'John Doe',
        email: 'john.doe@example.com',
      });
    return mapUser((await api.get('/users/profile')).data.data.user);
  },
  async updateProfile(data) {
    if (mocks) {
      const user = { ...(await this.profile()), ...data };
      write(keys.SESSION_KEY, user);
      return user;
    }
    return mapUser((await api.put('/users/profile', data)).data.data.user);
  },
};
