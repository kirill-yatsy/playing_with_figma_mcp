import { create } from 'zustand';

const TOKEN_KEY = 'auth_token';

interface AuthState {
  token: string | null;
  setToken: (token: string, remember: boolean) => void;
  logout: () => void;
}

// On init, check localStorage first (persistent session), then sessionStorage (tab session)
const storedToken =
  localStorage.getItem(TOKEN_KEY) ?? sessionStorage.getItem(TOKEN_KEY);

export const useAuthStore = create<AuthState>()((set) => ({
  token: storedToken,
  setToken: (token, remember) => {
    if (remember) {
      localStorage.setItem(TOKEN_KEY, token);
    } else {
      sessionStorage.setItem(TOKEN_KEY, token);
    }
    set({ token });
  },
  logout: () => {
    localStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(TOKEN_KEY);
    set({ token: null });
  },
}));
