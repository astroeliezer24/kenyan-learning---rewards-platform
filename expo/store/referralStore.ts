import { create } from 'zustand';
import { Referral } from '@/types';
import { useAuthStore } from './authStore';
import { Platform, Share } from 'react-native';

type ReferralState = {
  referrals: Referral[];
  isLoading: boolean;
  error: string | null;
  fetchReferrals: () => Promise<void>;
  shareReferralLink: () => Promise<void>;
};

// Mock referrals data
const mockReferrals: Referral[] = [
  {
    id: "ref-1",
    referrerId: "user-123",
    referredUserId: "user-456",
    referredUserName: "Jane Smith",
    status: "registered",
    commission: 200,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "ref-2",
    referrerId: "user-123",
    referredUserId: "user-789",
    referredUserName: "Bob Johnson",
    status: "paid",
    commission: 200,
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export const useReferralStore = create<ReferralState>((set, get) => ({
  referrals: [],
  isLoading: false,
  error: null,
  
  fetchReferrals: async () => {
    set({ isLoading: true, error: null });
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      set({ referrals: mockReferrals, isLoading: false });
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : "Failed to fetch referrals", 
        isLoading: false 
      });
    }
  },
  
  shareReferralLink: async () => {
    const user = useAuthStore.getState().user;
    if (!user) {
      set({ error: "You must be logged in to share your referral link" });
      return;
    }
    
    // In a real app, this would use the Share API to share the referral link
    const referralLink = `https://influencehub.com/register?ref=${user.referralCode}`;
    console.log("Sharing referral link:", referralLink);
    
    if (Platform.OS !== 'web') {
      try {
        await Share.share({
          message: `Join InfluenceHub using my referral code: ${user.referralCode}. Sign up here: ${referralLink}`,
        });
      } catch (error) {
        console.error("Error sharing:", error);
      }
    }
  },
}));