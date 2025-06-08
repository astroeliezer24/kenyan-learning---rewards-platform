import { create } from 'zustand';
import { Lesson } from '@/types';

type LessonState = {
  lessons: Lesson[];
  isLoading: boolean;
  error: string | null;
  fetchLessons: () => Promise<void>;
  completeLesson: (lessonId: string) => Promise<void>;
};

// Mock lessons data
const mockLessons: Lesson[] = [
  {
    id: "lesson-1",
    title: "Introduction to Influencer Marketing",
    description: "Learn the basics of influencer marketing and how to get started.",
    level: 1,
    type: "video",
    url: "https://example.com/videos/intro.mp4",
    rewardAmount: 100,
    thumbnail: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7",
    duration: "15 min",
    createdAt: new Date().toISOString(),
  },
  {
    id: "lesson-2",
    title: "Building Your Personal Brand",
    description: "Discover how to create a compelling personal brand that attracts followers.",
    level: 1,
    type: "pdf",
    url: "https://example.com/pdfs/personal-brand.pdf",
    rewardAmount: 150,
    thumbnail: "https://images.unsplash.com/photo-1557804506-669a67965ba0",
    duration: "20 min",
    createdAt: new Date().toISOString(),
  },
  {
    id: "lesson-3",
    title: "Content Creation Strategies",
    description: "Learn effective strategies for creating engaging content.",
    level: 1,
    type: "video",
    url: "https://example.com/videos/content-creation.mp4",
    rewardAmount: 200,
    thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    duration: "25 min",
    createdAt: new Date().toISOString(),
  },
  {
    id: "lesson-4",
    title: "Monetization Techniques",
    description: "Discover various ways to monetize your influence.",
    level: 2,
    type: "pdf",
    url: "https://example.com/pdfs/monetization.pdf",
    rewardAmount: 250,
    thumbnail: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e",
    duration: "30 min",
    createdAt: new Date().toISOString(),
  },
  {
    id: "lesson-5",
    title: "Working with Brands",
    description: "Learn how to approach and collaborate with brands effectively.",
    level: 2,
    type: "video",
    url: "https://example.com/videos/brand-collaboration.mp4",
    rewardAmount: 300,
    thumbnail: "https://images.unsplash.com/photo-1563986768609-322da13575f3",
    duration: "35 min",
    createdAt: new Date().toISOString(),
  },
];

export const useLessonStore = create<LessonState>((set, get) => ({
  lessons: [],
  isLoading: false,
  error: null,
  
  fetchLessons: async () => {
    set({ isLoading: true, error: null });
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      set({ lessons: mockLessons, isLoading: false });
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : "Failed to fetch lessons", 
        isLoading: false 
      });
    }
  },
  
  completeLesson: async (lessonId: string) => {
    set({ isLoading: true, error: null });
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      // In a real app, this would update the user's completed lessons and balance
      set({ isLoading: false });
      return;
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : "Failed to complete lesson", 
        isLoading: false 
      });
    }
  },
}));