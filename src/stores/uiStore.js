import { create } from 'zustand'

export const useUiStore = create(
  (set) => ({
    // Toast
    toast: {
      message: '',
      type: 'info', // 'info', 'success', 'error'
      isVisible: false,
    },
    showToast: ({ message, type = 'info' }) =>
      set({ toast: { message, type, isVisible: true } }),
    hideToast: () =>
      set((state) => ({
        toast: { ...state.toast, isVisible: false },
      })),

    // Modal
    modal: {
      isOpen: false,
      content: null, // React component
      title: '',
    },
    openModal: ({ title, content }) =>
      set({ modal: { isOpen: true, title, content } }),
    closeModal: () =>
      set({ modal: { isOpen: false, content: null, title: '' } }),

    // Theme
    theme: localStorage.getItem('theme') || 'light',
    toggleTheme: () =>
      set((state) => {
        const newTheme = state.theme === 'light' ? 'dark' : 'light'
        localStorage.setItem('theme', newTheme)
        document.documentElement.setAttribute('data-theme', newTheme)
        return { theme: newTheme }
      }),
  }),
)

// Initialize theme on load
document.documentElement.setAttribute(
  'data-theme',
  useUiStore.getState().theme,
)