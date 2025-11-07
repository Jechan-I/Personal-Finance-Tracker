import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export const useAuthStore = create(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,
      login: (username, password) => {
        // Mock login logic
        if (username === 'user' && password === 'pass123') {
          const mockUser = { id: 1, username: 'user', name: 'Demo User' }
          set({ isAuthenticated: true, user: mockUser })
          return true
        }
        return false
      },
      logout: () => {
        set({ isAuthenticated: false, user: null })
      },
    }),
    {
      name: 'auth-storage', // key in localStorage
      storage: createJSONStorage(() => localStorage), //  defaults to localStorage
    },
  ),
)