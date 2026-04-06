// src/store/authStore.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      login: (userData) => {
        console.log('🔐 Auth Store Login Payload:', userData); // ✅ DEBUG
        set({
          user: {
            _id: userData._id,
            name: userData.name,
            email: userData.email,
            isAdmin: userData.isAdmin, // ✅ CRITICAL
          },
          token: userData.token,
          isAuthenticated: true,
        });
      },

      logout: () => {
        set({ user: null, token: null, isAuthenticated: false });
        localStorage.removeItem('amazona-auth');
      },
    }),
    {
      name: 'amazona-auth', // localStorage key
      // Removed partialize to prevent serialization bugs
    }
  )
);