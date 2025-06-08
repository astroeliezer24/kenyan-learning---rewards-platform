export type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
  level: number;
  points: number;
  referralCode: string;
  referredBy?: string;
  isAdmin: boolean;
  profileImage?: string;
  balance: number;
  completedLessons: string[];
  createdAt: string;
};

export type Lesson = {
  id: string;
  title: string;
  description: string;
  level: number;
  type: 'pdf' | 'video';
  url: string;
  rewardAmount: number;
  thumbnail?: string;
  duration?: string;
  createdAt: string;
};

export type Referral = {
  id: string;
  referrerId: string;
  referredUserId: string;
  referredUserName: string;
  status: 'pending' | 'registered' | 'paid';
  commission: number;
  createdAt: string;
};

export type Transaction = {
  id: string;
  userId: string;
  amount: number;
  type: 'reward' | 'referral' | 'payout';
  status: 'pending' | 'completed' | 'failed';
  description: string;
  createdAt: string;
};

export type UserImage = {
  id: string;
  userId: string;
  imageUrl: string;
  description: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
};

export type AppSettings = {
  registrationFee: number;
  referralCommission: number;
  levelRewards: Record<number, number>;
};