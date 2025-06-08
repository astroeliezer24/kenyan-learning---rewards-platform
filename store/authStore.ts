import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '@/types';

type AuthState = {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: {
    name: string;
    email: string;
    phone: string;
    password: string;
    referralCode?: string;
  }) => Promise<void>;
  logout: () => void;
  clearError: () => void;
};

// Mock API functions - would be replaced with actual API calls
const mockLogin = async (email: string, password: string) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Check if admin login
  if (email === "admin@example.com" && password === "admin123") {
    return {
      user: {
        id: "admin-001",
        name: "Admin User",
        email: email,
        phone: "+254745678901",
        level: 5,
        points: 1000,
        referralCode: "ADMIN001",
        isAdmin: true,
        balance: 0,
        completedLessons: [],
        createdAt: new Date().toISOString(),
      },
      token: "mock-admin-jwt-token"
    };
  }
  
  // Regular user login
  return {
    user: {
      id: "user-123",
      name: "John Doe",
      email: email,
      phone: "+254712345678",
      level: 1,
      points: 0,
      referralCode: "JOHN123",
      isAdmin: false,
      balance: 0,
      completedLessons: [],
      createdAt: new Date().toISOString(),
    },
    token: "mock-jwt-token"
  };
};

const mockRegister = async (userData: any) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // Mock user data
  return {
    user: {
      id: "user-" + Math.floor(Math.random() * 1000),
      name: userData.name,
      email: userData.email,
      phone: userData.phone,
      level: 1,
      points: 0,
      referralCode: userData.name.substring(0, 4).toUpperCase() + Math.floor(Math.random() * 1000),
      referredBy: userData.referralCode,
      isAdmin: false,
      balance: 0,
      completedLessons: [],
      createdAt: new Date().toISOString(),
    },
    token: "mock-jwt-token"
  };
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isLoading: false,
      error: null,
      
      login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
          const { user, token } = await mockLogin(email, password);
          set({ user, token, isLoading: false });
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : "Login failed", 
            isLoading: false 
          });
        }
      },
      
      register: async (userData) => {
        set({ isLoading: true, error: null });
        try {
          const { user, token } = await mockRegister(userData);
          set({ user, token, isLoading: false });
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : "Registration failed", 
            isLoading: false 
          });
        }
      },
      
      logout: () => {
        set({ user: null, token: null });
      },
      
      clearError: () => {
        set({ error: null });
      },
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);