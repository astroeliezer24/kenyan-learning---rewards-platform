import React, { useEffect, useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  ActivityIndicator,
  Alert
} from 'react-native';
import { CreditCard, DollarSign } from 'lucide-react-native';
import { useTransactionStore } from '@/store/transactionStore';
import { useAuthStore } from '@/store/authStore';
import { TransactionItem } from '@/components/TransactionItem';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { EmptyState } from '@/components/EmptyState';
import { colors } from '@/constants/colors';
import { theme } from '@/constants/theme';

export default function WalletScreen() {
  const { transactions, fetchTransactions, requestPayout, isLoading } = useTransactionStore();
  const { user } = useAuthStore();
  const [isPayoutLoading, setIsPayoutLoading] = useState(false);
  
  useEffect(() => {
    fetchTransactions();
  }, []);
  
  const handlePayout = async () => {
    if (!user || user.balance <= 0) {
      Alert.alert(
        "Payout Failed",
        "You need to have a positive balance to request a payout."
      );
      return;
    }
    
    setIsPayoutLoading(true);
    try {
      await requestPayout();
      Alert.alert(
        "Payout Requested",
        "Your payout request has been submitted. The funds will be sent to your M-Pesa account shortly."
      );
    } catch (error) {
      Alert.alert(
        "Payout Failed",
        "There was an error processing your payout request. Please try again later."
      );
    } finally {
      setIsPayoutLoading(false);
    }
  };
  
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }
  
  return (
    <View style={styles.container}>
      <Card style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Available Balance</Text>
        <View style={styles.balanceRow}>
          <Text style={styles.currencySymbol}>KES</Text>
          <Text style={styles.balanceAmount}>{user?.balance || 0}</Text>
        </View>
        <Button
          title="Request Payout"
          onPress={handlePayout}
          isLoading={isPayoutLoading}
          disabled={!user || user.balance <= 0}
          style={styles.payoutButton}
        />
      </Card>
      
      <View style={styles.statsRow}>
        <Card style={styles.statCard}>
          <View style={styles.statIconContainer}>
            <DollarSign size={20} color={colors.success} />
          </View>
          <Text style={styles.statAmount}>
            +{transactions
              .filter(t => t.type !== 'payout' && t.status === 'completed')
              .reduce((sum, t) => sum + t.amount, 0)} KES
          </Text>
          <Text style={styles.statLabel}>Total Earned</Text>
        </Card>
        
        <Card style={styles.statCard}>
          <View style={[styles.statIconContainer, styles.outgoingIcon]}>
            <DollarSign size={20} color={colors.error} />
          </View>
          <Text style={[styles.statAmount, styles.outgoingAmount]}>
            -{transactions
              .filter(t => t.type === 'payout' && t.status === 'completed')
              .reduce((sum, t) => sum + t.amount, 0)} KES
          </Text>
          <Text style={styles.statLabel}>Total Withdrawn</Text>
        </Card>
      </View>
      
      <Text style={styles.sectionTitle}>Transaction History</Text>
      
      {transactions.length > 0 ? (
        <FlatList
          data={transactions}
          renderItem={({ item }) => <TransactionItem transaction={item} />}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <EmptyState
          title="No Transactions Yet"
          message="Complete lessons and refer friends to start earning rewards!"
          icon={<CreditCard size={60} color={colors.primary} />}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: theme.spacing.md,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  balanceCard: {
    backgroundColor: colors.primary,
    marginBottom: theme.spacing.md,
  },
  balanceLabel: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
    marginBottom: 4,
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: theme.spacing.md,
  },
  currencySymbol: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginRight: 4,
    marginBottom: 4,
  },
  balanceAmount: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  payoutButton: {
    backgroundColor: '#FFFFFF',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.md,
  },
  statCard: {
    flex: 1,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  statIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(40, 167, 69, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  outgoingIcon: {
    backgroundColor: 'rgba(220, 53, 69, 0.1)',
  },
  statAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.success,
    marginBottom: 4,
  },
  outgoingAmount: {
    color: colors.error,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textLight,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: theme.spacing.md,
  },
  listContent: {
    paddingBottom: theme.spacing.lg,
  },
});