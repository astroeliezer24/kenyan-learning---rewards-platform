import { create } from 'zustand';
import { UserImage } from '@/types';
import * as ImagePicker from 'expo-image-picker';

type ImageState = {
  images: UserImage[];
  isLoading: boolean;
  error: string | null;
  fetchImages: () => Promise<void>;
  uploadImage: (description: string) => Promise<void>;
};

// Mock images data
const mockImages: UserImage[] = [
  {
    id: "img-1",
    userId: "user-123",
    imageUrl: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0",
    description: "My first campaign with Brand X",
    status: "approved",
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "img-2",
    userId: "user-123",
    imageUrl: "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb",
    description: "Working on my content strategy",
    status: "pending",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export const useImageStore = create<ImageState>((set, get) => ({
  images: [],
  isLoading: false,
  error: null,
  
  fetchImages: async () => {
    set({ isLoading: true, error: null });
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      set({ images: mockImages, isLoading: false });
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : "Failed to fetch images", 
        isLoading: false 
      });
    }
  },
  
  uploadImage: async (description: string) => {
    set({ isLoading: true, error: null });
    try {
      // Request permission to access the photo library
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        throw new Error('Permission to access media library was denied');
      }
      
      // Launch the image picker
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });
      
      if (!result.canceled) {
        // In a real app, this would upload the image to a server
        console.log("Selected image:", result.assets[0].uri);
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Add the new image to the list
        const newImage: UserImage = {
          id: `img-${Date.now()}`,
          userId: "user-123",
          imageUrl: result.assets[0].uri,
          description,
          status: "pending",
          createdAt: new Date().toISOString(),
        };
        
        set(state => ({
          images: [newImage, ...state.images],
          isLoading: false,
        }));
      } else {
        set({ isLoading: false });
      }
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : "Failed to upload image", 
        isLoading: false 
      });
    }
  },
}));