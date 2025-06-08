import React from 'react';
import { Stack, useRouter } from 'expo-router';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { useAuthStore } from '@/store/authStore';
import { colors } from '@/constants/colors';
import { theme } from '@/constants/theme';

export default function AdminLayout() {
  const router = useRouter();
  const { user } = useAuthStore();
  
  // Redirect non-admin users
  React.useEffect(() => {
    if (user && !user.isAdmin) {
      router.replace('/');
    }
  }, [user]);

  if (!user?.isAdmin) {
    return null;
  }

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.adminPrimary,
        },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        headerLeft: () => (
          <TouchableOpacity 
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <ArrowLeft size={24} color="#FFFFFF" />
          </TouchableOpacity>
        ),
      }}
    >
      <Stack.Screen 
        name="index" 
        options={{ 
          title: "Admin Dashboard",
          headerLeft: () => (
            <TouchableOpacity 
              onPress={() => router.replace('/')}
              style={styles.backButton}
            >
              <ArrowLeft size={24} color="#FFFFFF" />
            </TouchableOpacity>
          ),
        }} 
      />
      <Stack.Screen name="users" options={{ title: "Manage Users" }} />
      <Stack.Screen name="lessons" options={{ title: "Manage Lessons" }} />
      <Stack.Screen name="referrals" options={{ title: "Manage Referrals" }} />
      <Stack.Screen name="transactions" options={{ title: "Manage Transactions" }} />
      <Stack.Screen name="images" options={{ title: "Image Approvals" }} />
      <Stack.Screen name="settings" options={{ title: "App Settings" }} />
    </Stack>
  );
}

const styles = StyleSheet.create({
  backButton: {
    padding: 8,
  },
});