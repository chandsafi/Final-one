import { create } from "zustand";
import { persist } from "zustand/middleware";
import { User } from "@/types";
import { authAPI } from "@/api";

interface AuthStore {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => void;
  initializeAuth: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isLoading: false,
      login: async (email: string, password: string) => {
        set({ isLoading: true });
        try {
          const response = await authAPI.login({ email, password });
          set({
            user: response.data.user,
            token: response.data.token,
            isLoading: false
          });
          localStorage.setItem("token", response.data.token);
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },
      register: async (data: any) => {
        set({ isLoading: true });
        try {
          const response = await authAPI.register(data);
          set({
            user: response.data.user,
            isLoading: false
          });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },
      logout: () => {
        set({ user: null, token: null });
        localStorage.removeItem("token");
      },
      initializeAuth: async () => {
        const token = localStorage.getItem("token");
        if (token) {
          try {
            const response = await authAPI.getCurrentUser();
            set({ user: response.data.user, token });
          } catch {
            localStorage.removeItem("token");
          }
        }
      }
    }),
    {
      name: "auth-store"
    }
  )
);
