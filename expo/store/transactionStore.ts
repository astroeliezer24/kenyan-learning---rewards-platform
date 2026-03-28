import { create } from 'zustand';
import { Transaction } from '@/types';

type TransactionState = {
  transactions: Transaction[];
  isLoading: boolean;
  error: string | null;
  fetchTransactions: () => Promise<void>;
  requestPayout: () => Promise<void>;
};

// Mock transactions data
const mockTransactions: Transaction[] = [
  {
    id: "tx-1",
    userId: "user-123",
    amount: 100,
    type: "reward",
    status: "completed",
    description: "Completed lesson: Introduction to Influencer Marketing",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "tx-2",
    userId: "user-123",
    amount: 200,
    type: "referral",
    status: "completed",
    description: "Referral commission: Jane Smith",
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "tx-3",
    userId: "user-123",
    amount: 300,
    type: "payout",
    status: "completed",
    description: "M-Pesa payout",
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export const useTransactionStore = create<TransactionState>((set, get) => ({
  transactions: [],
  isLoading: false,
  error: null,
  
  fetchTransactions: async () => {
    set({ isLoading: true, error: null });
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      set({ transactions: mockTransactions, isLoading: false });
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : "Failed to fetch transactions", 
        isLoading: false 
      });
    }
  },
  
  requestPayout: async () => {
    set({ isLoading: true, error: null });
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      // In a real app, this would initiate an M-Pesa payout
      set({ isLoading: false });
      return;
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : "Failed to request payout", 
        isLoading: false 
      });
    }
  },
}));