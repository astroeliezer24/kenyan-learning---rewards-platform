import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  ActivityIndicator,
  Alert
} from 'react-native';
import { User, Users, DollarSign } from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { theme } from '@/constants/theme';
import { Referral } from '@/types';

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
  {
    id: "ref-3",
    referrerId: "user-456",
    referredUserId: "user-101",
    referredUserName: "Alice Brown",
    status: "pending",
    commission: 200,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "ref-4",
    referrerId: "user-789",
    referredUserId: "user-102",
    referredUserName: "Charlie Davis",
    status: "registered",
    commission: 200,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "ref-5",
    referrerId: "user-456",
    referredUserId: "user-103",
    referredUserName: "Eva Wilson",
    status: "paid",
    commission: 200,
    createdAt: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export default function ManageReferrals() {
  const [referrals, setReferrals] = useState<Referral[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setReferrals(mockReferrals);
      setIsLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);
  
  const handlePayCommission = (referral: Referral) => {
    // Update the referral status
    const updatedReferrals = referrals.map(ref => 
      ref.id === referral.id ? { ...ref, status: 'paid' as const } : ref
    );
    setReferrals(updatedReferrals);
    
    Alert.alert("Success", "Commission payment processed successfully");
  };
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'registered':
        return colors.success;
      case 'paid':
        return colors.success;
      default:
        return colors.secondary;
    }
  };
  
  const renderReferralItem = ({ item }: { item: Referral }) => (
    <View style={styles.referralItem}>
      <View style={styles.referralHeader}>
        <View style={styles.iconContainer}>
          <User size={20} color={colors.adminPrimary} />
        </View>
        
        <View style={styles.referralInfo}>
          <Text style={styles.referrerText}>Referrer ID: {item.referrerId}</Text>
          <Text style={styles.referredText}>
            Referred: <Text style={styles.userName}>{item.referredUserName}</Text>
          </Text>
          <Text style={styles.referralDate}>
            Date: {new Date(item.createdAt).toLocaleDateString()}
          </Text>
        </View>
        
        <View style={styles.statusContainer}>
          <Text style={styles.commission}>+{item.commission} KES</Text>
          <View style={[
            styles.statusBadge, 
            { backgroundColor: getStatusColor(item.status) }
          ]}>
            <Text style={styles.statusText}>{item.status}</Text>
          </View>
        </View>
      </View>
      
      {item.status === 'registered' && (
        <View style={styles.actionContainer}>
          <TouchableOpacity 
            style={styles.payButton}
            onPress={() => handlePayCommission(item)}
          >
            <DollarSign size={18} color="#FFFFFF" style={styles.actionIcon} />
            <Text style={styles.payButtonText}>Pay Commission</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
  
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.adminPrimary} />
        <Text style={styles.loadingText}>Loading referrals...</Text>
      </View>
    );
  }
  
  return (
    <View style={styles.container}>
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{referrals.length}</Text>
          <Text style={styles.statLabel}>Total Referrals</Text>
        </View>
        
        <View style={styles.statItem}>
          <Text style={styles.statValue}>
            {referrals.filter(ref => ref.status === 'registered').length}
          </Text>
          <Text style={styles.statLabel}>Pending Payment</Text>
        </View>
        
        <View style={styles.statItem}>
          <Text style={styles.statValue}>
            {referrals.reduce((sum, ref) => sum + ref.commission, 0)} KES
          </Text>
          <Text style={styles.statLabel}>Total Commission</Text>
        </View>
      </View>
      
      <Text style={styles.sectionTitle}>All Referrals</Text>
      
      <FlatList
        data={referrals}
        renderItem={renderReferralItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Users size={60} color={colors.adminTextLight} />
            <Text style={styles.emptyText}>No referrals found</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.adminBackground,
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
  statsRow: {
    flexDirection: 'row',
    backgroundColor: colors.adminCard,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    padding: theme.spacing.md,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.adminText,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: colors.adminTextLight,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.adminText,
    marginBottom: theme.spacing.md,
  },
  listContent: {
    paddingBottom: theme.spacing.md,
  },
  referralItem: {
    backgroundColor: colors.adminCard,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    overflow: 'hidden',
  },
  referralHeader: {
    flexDirection: 'row',
    padding: theme.spacing.md,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(74, 111, 165, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.md,
  },
  referralInfo: {
    flex: 1,
  },
  referrerText: {
    fontSize: 14,
    color: colors.adminTextLight,
    marginBottom: 4,
  },
  referredText: {
    fontSize: 14,
    color: colors.adminTextLight,
    marginBottom: 4,
  },
  userName: {
    fontWeight: 'bold',
    color: colors.adminText,
  },
  referralDate: {
    fontSize: 12,
    color: colors.adminTextLight,
  },
  statusContainer: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  commission: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.success,
    marginBottom: 4,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: 'bold',
    textTransform: 'capitalize',
  },
  actionContainer: {
    padding: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.adminBorder,
  },
  payButton: {
    backgroundColor: colors.success,
    borderRadius: theme.borderRadius.md,
    paddingVertical: theme.spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionIcon: {
    marginRight: 8,
  },
  payButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  emptyContainer: {
    padding: theme.spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: colors.adminTextLight,
    marginTop: theme.spacing.md,
  },
});