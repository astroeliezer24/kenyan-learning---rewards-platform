import { useEffect } from 'react';
import { Redirect } from 'expo-router';
import { useAuthStore } from '@/store/authStore';

export default function Index() {
  const { user } = useAuthStore();
  
  // If the user is authenticated, redirect to the home screen
  // Otherwise, redirect to the login screen
  return user ? <Redirect href="/(tabs)" /> : <Redirect href="/auth/login" />;
}