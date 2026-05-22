import { create } from 'zustand';
import type { AuthState, Credentials } from '../types';

const VALID_USER = {
  email: 'pepe@gmail.com',
  password: 'pepePassword23',
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  error: null,

  login: (credentials: Credentials): boolean => {
    if (
      credentials.email === VALID_USER.email &&
      credentials.password === VALID_USER.password
    ) {
      set({
        user: { email: credentials.email },
        isAuthenticated: true,
        error: null,
      });
      return true;
    }

    set({ error: 'Credenciales incorrectas. Verifica el email y/o contraseña.' });
    return false;
  },

  logout: () => {
    set({ user: null, isAuthenticated: false, error: null });
  },
}));
