import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { User } from 'lucide-react-native';
import { Referral } from '@/types';
import { colors } from '@/constants/colors';
import { theme } from '@/constants/theme';

interface ReferralItemProps {
  referral: Referral;
}

export const ReferralItem: React.FC<ReferralItemProps> = ({ referral }) => {
  const getStatusColor = () => {
    switch (referral.status) {
      case 'registered':
        return colors.success;
      case 'paid':
        return colors.success;
      default:
        return colors.secondary;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <User size={20} color={colors.primary} />
      </View>
      
      <View style={styles.details}>
        <Text style={styles.name}>{referral.referredUserName}</Text>
        <Text style={styles.date}>Joined: {formatDate(referral.createdAt)}</Text>
      </View>
      
      <View style={styles.statusContainer}>
        <Text style={styles.commission}>+{referral.commission} KES</Text>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor() }]}>
          <Text style={styles.statusText}>{referral.status}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.md,
  },
  details: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.text,
    marginBottom: 4,
  },
  date: {
    fontSize: 14,
    color: colors.textLight,
  },
  statusContainer: {
    alignItems: 'flex-end',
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
    textTransform: 'capitalize',
  },
});