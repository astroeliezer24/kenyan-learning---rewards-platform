import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Image, 
  TouchableOpacity, 
  ScrollView,
  Alert,
  Platform
} from 'react-native';
import { useRouter } from 'expo-router';
import { 
  Camera, 
  ChevronRight, 
  HelpCircle, 
  LogOut, 
  Settings, 
  Shield, 
  User,
  LayoutDashboard
} from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import * as Haptics from 'expo-haptics';
import { useAuthStore } from '@/store/authStore';
import { Card } from '@/components/Card';
import { colors } from '@/constants/colors';
import { theme } from '@/constants/theme';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const [profileImage, setProfileImage] = useState<string | null>(
    user?.profileImage || null
  );
  
  const pickImage = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert(
          "Permission Required",
          "Please allow access to your photo library to change your profile picture."
        );
        return;
      }
      
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });
      
      if (!result.canceled) {
        setProfileImage(result.assets[0].uri);
        // In a real app, this would upload the image to a server
        console.log("Selected image:", result.assets[0].uri);
        
        if (Platform.OS !== 'web') {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }
      }
    } catch (error) {
      console.error("Error picking image:", error);
      Alert.alert(
        "Error",
        "There was an error selecting your image. Please try again."
      );
    }
  };
  
  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Logout",
          onPress: () => {
            logout();
            router.replace('/auth/login');
          },
          style: "destructive"
        }
      ]
    );
  };
  
  const renderMenuItem = (
    icon: React.ReactNode,
    title: string,
    onPress: () => void,
    showBorder: boolean = true
  ) => (
    <TouchableOpacity 
      style={[styles.menuItem, showBorder && styles.menuItemBorder]}
      onPress={onPress}
    >
      <View style={styles.menuItemLeft}>
        {icon}
        <Text style={styles.menuItemText}>{title}</Text>
      </View>
      <ChevronRight size={20} color={colors.textLight} />
    </TouchableOpacity>
  );
  
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View style={styles.profileImageContainer}>
          <Image 
            source={{ 
              uri: profileImage || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop'
            }} 
            style={styles.profileImage}
          />
          <TouchableOpacity 
            style={styles.cameraButton}
            onPress={pickImage}
          >
            <Camera size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
        
        <Text style={styles.name}>{user?.name || 'User'}</Text>
        <Text style={styles.email}>{user?.email || 'user@example.com'}</Text>
        
        <View style={styles.levelBadge}>
          <Text style={styles.levelText}>Level {user?.level || 1}</Text>
        </View>
      </View>
      
      <Card style={styles.card}>
        <Text style={styles.sectionTitle}>Account</Text>
        
        {user?.isAdmin && renderMenuItem(
          <LayoutDashboard size={20} color={colors.primary} style={styles.menuIcon} />,
          "Admin Dashboard",
          () => router.push('/admin')
        )}
        
        {renderMenuItem(
          <User size={20} color={colors.primary} style={styles.menuIcon} />,
          "Personal Information",
          () => router.push('/profile/personal-info')
        )}
        
        {renderMenuItem(
          <Shield size={20} color={colors.primary} style={styles.menuIcon} />,
          "Privacy & Security",
          () => router.push('/profile/privacy')
        )}
        
        {renderMenuItem(
          <Settings size={20} color={colors.primary} style={styles.menuIcon} />,
          "Settings",
          () => router.push('/profile/settings'),
          false
        )}
      </Card>
      
      <Card style={styles.card}>
        <Text style={styles.sectionTitle}>Support</Text>
        
        {renderMenuItem(
          <HelpCircle size={20} color={colors.primary} style={styles.menuIcon} />,
          "Help & Support",
          () => router.push('/profile/support'),
          false
        )}
      </Card>
      
      <TouchableOpacity 
        style={styles.logoutButton}
        onPress={handleLogout}
      >
        <LogOut size={20} color={colors.error} style={styles.logoutIcon} />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
      
      <Text style={styles.versionText}>Version 1.0.0</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    alignItems: 'center',
    paddingVertical: theme.spacing.xl,
  },
  profileImageContainer: {
    position: 'relative',
    marginBottom: theme.spacing.md,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.border,
  },
  cameraButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: colors.primary,
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.background,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  email: {
    fontSize: 16,
    color: colors.textLight,
    marginBottom: theme.spacing.md,
  },
  levelBadge: {
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 16,
  },
  levelText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  card: {
    marginHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: theme.spacing.sm,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: theme.spacing.md,
  },
  menuItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuIcon: {
    marginRight: theme.spacing.md,
  },
  menuItemText: {
    fontSize: 16,
    color: colors.text,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: theme.spacing.md,
    marginVertical: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    backgroundColor: 'rgba(220, 53, 69, 0.1)',
  },
  logoutIcon: {
    marginRight: theme.spacing.sm,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.error,
  },
  versionText: {
    textAlign: 'center',
    fontSize: 14,
    color: colors.textLight,
    marginBottom: theme.spacing.xl,
  },
});