import React, { useEffect, useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  ActivityIndicator
} from 'react-native';
import { useRouter } from 'expo-router';
import { 
  Users, 
  BookOpen, 
  CreditCard, 
  Image as ImageIcon, 
  Settings, 
  UserCheck,
  TrendingUp
} from 'lucide-react-native';
import { useAuthStore } from '@/store/authStore';
import { Card } from '@/components/Card';
import { colors } from '@/constants/colors';
import { theme } from '@/constants/theme';

// Mock admin stats
const mockStats = {
  totalUsers: 156,
  activeUsers: 124,
  totalLessons: 15,
  totalReferrals: 87,
  pendingPayouts: 12,
  pendingImages: 8,
  totalRevenue: 78500,
  weeklyGrowth: 14,
};

interface AdminMenuItemProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  onPress: () => void;
}

export default function AdminDashboard() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState(mockStats);
  
  useEffect(() => {
    // Simulate loading admin data
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);
  
  // Redirect non-admin users
  useEffect(() => {
    if (user && !user.isAdmin) {
      router.replace('/');
    }
  }, [user]);
  
  if (!user?.isAdmin) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.adminPrimary} />
        <Text style={styles.loadingText}>Checking permissions...</Text>
      </View>
    );
  }
  
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.adminPrimary} />
        <Text style={styles.loadingText}>Loading dashboard...</Text>
      </View>
    );
  }
  
  const AdminMenuItem: React.FC<AdminMenuItemProps> = ({ icon, title, subtitle, onPress }) => (
    <TouchableOpacity 
      style={styles.menuItem}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.menuIconContainer}>
        {icon}
      </View>
      <View style={styles.menuContent}>
        <Text style={styles.menuTitle}>{title}</Text>
        <Text style={styles.menuSubtitle}>{subtitle}</Text>
      </View>
    </TouchableOpacity>
  );
  
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.welcomeText}>
        Welcome back, {user.name.split(' ')[0]}
      </Text>
      
      <View style={styles.statsContainer}>
        <Card style={styles.statCard}>
          <View style={styles.statContent}>
            <Text style={styles.statValue}>{stats.totalUsers}</Text>
            <Text style={styles.statLabel}>Total Users</Text>
          </View>
          <View style={[styles.statIconContainer, { backgroundColor: 'rgba(74, 111, 165, 0.1)' }]}>
            <Users size={24} color={colors.adminPrimary} />
          </View>
        </Card>
        
        <Card style={styles.statCard}>
          <View style={styles.statContent}>
            <Text style={styles.statValue}>{stats.activeUsers}</Text>
            <Text style={styles.statLabel}>Active Users</Text>
          </View>
          <View style={[styles.statIconContainer, { backgroundColor: 'rgba(249, 199, 132, 0.1)' }]}>
            <UserCheck size={24} color={colors.secondary} />
          </View>
        </Card>
        
        <Card style={styles.statCard}>
          <View style={styles.statContent}>
            <Text style={styles.statValue}>{stats.totalRevenue.toLocaleString()} KES</Text>
            <Text style={styles.statLabel}>Total Revenue</Text>
          </View>
          <View style={[styles.statIconContainer, { backgroundColor: 'rgba(40, 167, 69, 0.1)' }]}>
            <CreditCard size={24} color={colors.success} />
          </View>
        </Card>
        
        <Card style={styles.statCard}>
          <View style={styles.statContent}>
            <Text style={styles.statValue}>{stats.weeklyGrowth}%</Text>
            <Text style={styles.statLabel}>Weekly Growth</Text>
          </View>
          <View style={[styles.statIconContainer, { backgroundColor: 'rgba(220, 53, 69, 0.1)' }]}>
            <TrendingUp size={24} color={colors.error} />
          </View>
        </Card>
      </View>
      
      <Text style={styles.sectionTitle}>Quick Actions</Text>
      
      <View style={styles.menuContainer}>
        <AdminMenuItem 
          icon={<Users size={24} color={colors.adminPrimary} />}
          title="Manage Users"
          subtitle={`${stats.totalUsers} total users`}
          onPress={() => router.push('/admin/users')}
        />
        
        <AdminMenuItem 
          icon={<BookOpen size={24} color={colors.adminPrimary} />}
          title="Manage Lessons"
          subtitle={`${stats.totalLessons} lessons available`}
          onPress={() => router.push('/admin/lessons')}
        />
        
        <AdminMenuItem 
          icon={<UserCheck size={24} color={colors.adminPrimary} />}
          title="Manage Referrals"
          subtitle={`${stats.totalReferrals} total referrals`}
          onPress={() => router.push('/admin/referrals')}
        />
        
        <AdminMenuItem 
          icon={<CreditCard size={24} color={colors.adminPrimary} />}
          title="Manage Transactions"
          subtitle={`${stats.pendingPayouts} pending payouts`}
          onPress={() => router.push('/admin/transactions')}
        />
        
        <AdminMenuItem 
          icon={<ImageIcon size={24} color={colors.adminPrimary} />}
          title="Image Approvals"
          subtitle={`${stats.pendingImages} pending approvals`}
          onPress={() => router.push('/admin/images')}
        />
        
        <AdminMenuItem 
          icon={<Settings size={24} color={colors.adminPrimary} />}
          title="App Settings"
          subtitle="Configure app parameters"
          onPress={() => router.push('/admin/settings')}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.adminBackground,
  },
  content: {
    padding: theme.spacing.md,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.adminBackground,
  },
  loadingText: {
    marginTop: theme.spacing.md,
    color: colors.adminPrimary,
    fontSize: 16,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.adminText,
    marginBottom: theme.spacing.md,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.lg,
  },
  statCard: {
    width: '48%',
    marginBottom: theme.spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.adminCard,
  },
  statContent: {
    flex: 1,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.adminText,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: colors.adminTextLight,
  },
  statIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.adminText,
    marginBottom: theme.spacing.md,
  },
  menuContainer: {
    backgroundColor: colors.adminCard,
    borderRadius: theme.borderRadius.md,
    overflow: 'hidden',
    marginBottom: theme.spacing.lg,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.adminBorder,
  },
  menuIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(74, 111, 165, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.md,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.adminText,
    marginBottom: 4,
  },
  menuSubtitle: {
    fontSize: 14,
    color: colors.adminTextLight,
  },
});