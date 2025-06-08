import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ArrowDownLeft, ArrowUpRight, CreditCard } from 'lucide-react-native';
import { Transaction } from '@/types';
import { colors } from '@/constants/colors';
import { theme } from '@/constants/theme';

interface TransactionItemProps {
  transaction: Transaction;
}

export const TransactionItem: React.FC<TransactionItemProps> = ({ transaction }) => {
  const getIcon = () => {
    switch (transaction.type) {
      case 'reward':
        return <ArrowDownLeft size={20} color={colors.success} />;
      case 'referral':
        return <ArrowDownLeft size={20} color={colors.success} />;
      case 'payout':
        return <ArrowUpRight size={20} color={colors.error} />;
      default:
        return <CreditCard size={20} color={colors.primary} />;
    }
  };

  const getTypeLabel = () => {
    switch (transaction.type) {
      case 'reward':
        return 'Lesson Reward';
      case 'referral':
        return 'Referral Bonus';
      case 'payout':
        return 'M-Pesa Payout';
      default:
        return 'Transaction';
    }
  };

  const getAmountColor = () => {
    return transaction.type === 'payout' ? colors.error : colors.success;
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
      <View style={styles.iconContainer}>{getIcon()}</View>
      
      <View style={styles.details}>
        <Text style={styles.type}>{getTypeLabel()}</Text>
        <Text style={styles.description} numberOfLines={1}>
          {transaction.description}
        </Text>
        <Text style={styles.date}>{formatDate(transaction.createdAt)}</Text>
      </View>
      
      <View style={styles.amountContainer}>
        <Text style={[styles.amount, { color: getAmountColor() }]}>
          {transaction.type === 'payout' ? '-' : '+'}{transaction.amount} KES
        </Text>
        <Text style={[styles.status, styles[transaction.status]]}>
          {transaction.status}
        </Text>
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
  type: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.text,
    marginBottom: 2,
  },
  description: {
    fontSize: 14,
    color: colors.textLight,
    marginBottom: 2,
  },
  date: {
    fontSize: 12,
    color: colors.textLight,
  },
  amountContainer: {
    alignItems: 'flex-end',
  },
  amount: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  status: {
    fontSize: 12,
    textTransform: 'capitalize',
  },
  completed: {
    color: colors.success,
  },
  pending: {
    color: colors.secondary,
  },
  failed: {
    color: colors.error,
  },
});