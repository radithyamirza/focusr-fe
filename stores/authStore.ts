import { create } from "zustand";
import * as SecureStore from "expo-secure-store";

const TOKEN_KEY = "focusr_auth_token";

interface AuthState {
  token: string | null;
  setAuth: (token: string) => void;
  clearAuth: () => void;
  hydrate: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,

  setAuth: (token: string) => {
    set({ token });
    SecureStore.setItemAsync(TOKEN_KEY, token).catch(() => {
      // best-effort persistence; token is already in memory
    });
  },

  clearAuth: () => {
    set({ token: null });
    SecureStore.deleteItemAsync(TOKEN_KEY).catch(() => {
      // best-effort deletion
    });
  },

  hydrate: async () => {
    const token = await SecureStore.getItemAsync(TOKEN_KEY);
    if (token) {
      set({ token });
    }
  },
}));
