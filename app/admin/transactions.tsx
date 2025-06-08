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
import { ArrowDownLeft, ArrowUpRight, CheckCircle, CreditCard, DollarSign } from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { theme } from '@/constants/theme';
import { Transaction } from '@/types';

// Mock transactions data
const mockTransactions: Transaction[] = [
  {
    id: "tx-1",
    userId: "user-123",
    amount: 100,
    type: "reward",
    status: "completed",
    description: "Completed lesson: Introduction to Influencer Marketing",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "tx-2",
    userId: "user-123",
    amount: 200,
    type: "referral",
    status: "completed",
    description: "Referral commission: Jane Smith",
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "tx-3",
    userId: "user-456",
    amount: 300,
    type: "payout",
    status: "pending",
    description: "M-Pesa payout request",
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "tx-4",
    userId: "user-789",
    amount: 500,
    type: "payout",
    status: "pending",
    description: "M-Pesa payout request",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "tx-5",
    userId: "user-456",
    amount: 150,
    type: "reward",
    status: "completed",
    description: "Completed lesson: Building Your Personal Brand",
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export default function ManageTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [pendingPayouts, setPendingPayouts] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setTransactions(mockTransactions);
      setPendingPayouts(mockTransactions.filter(tx => 
        tx.type === 'payout' && tx.status === 'pending'
      ));
      setIsLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);
  
  const handleApprovePayment = (transaction: Transaction) => {
    // Update the transaction status
    const updatedTransactions = transactions.map(tx => 
      tx.id === transaction.id ? { ...tx, status: 'completed' as const } : tx
    );
    setTransactions(updatedTransactions);
    setPendingPayouts(updatedTransactions.filter(tx => 
      tx.type === 'payout' && tx.status === 'pending'
    ));
    
    Alert.alert("Success", "Payment approved successfully");
  };
  
  const getTransactionIcon = (transaction: Transaction) => {
    switch (transaction.type) {
      case 'reward':
        return <ArrowDownLeft size={20} color={colors.success} />;
      case 'referral':
        return <ArrowDownLeft size={20} color={colors.success} />;
      case 'payout':
        return <ArrowUpRight size={20} color={colors.error} />;
      default:
        return <CreditCard size={20} color={colors.adminPrimary} />;
    }
  };
  
  const getTypeLabel = (transaction: Transaction) => {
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
  
  const renderTransactionItem = ({ item }: { item: Transaction }) => (
    <View style={styles.transactionItem}>
      <View style={styles.transactionHeader}>
        <View style={styles.iconContainer}>
          {getTransactionIcon(item)}
        </View>
        
        <View style={styles.transactionInfo}>
          <Text style={styles.transactionType}>{getTypeLabel(item)}</Text>
          <Text style={styles.transactionDescription}>{item.description}</Text>
          <Text style={styles.transactionDate}>
            {new Date(item.createdAt).toLocaleDateString()} • User ID: {item.userId}
          </Text>
        </View>
        
        <View style={styles.amountContainer}>
          <Text style={[
            styles.amount, 
            item.type === 'payout' ? styles.payoutAmount : styles.incomeAmount
          ]}>
            {item.type === 'payout' ? '-' : '+'}{item.amount} KES
          </Text>
          <View style={[
            styles.statusBadge,
            item.status === 'completed' ? styles.completedBadge : styles.pendingBadge
          ]}>
            <Text style={styles.statusText}>{item.status}</Text>
          </View>
        </View>
      </View>
      
      {item.type === 'payout' && item.status === 'pending' && (
        <View style={styles.actionContainer}>
          <TouchableOpacity 
            style={styles.approveButton}
            onPress={() => handleApprovePayment(item)}
          >
            <CheckCircle size={18} color="#FFFFFF" style={styles.actionIcon} />
            <Text style={styles.approveButtonText}>Approve Payment</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
  
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.adminPrimary} />
        <Text style={styles.loadingText}>Loading transactions...</Text>
      </View>
    );
  }
  
  return (
    <View style={styles.container}>
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{transactions.length}</Text>
          <Text style={styles.statLabel}>Total Transactions</Text>
        </View>
        
        <View style={styles.statItem}>
          <Text style={styles.statValue}>
            {transactions.filter(tx => tx.type === 'payout' && tx.status === 'pending').length}
          </Text>
          <Text style={styles.statLabel}>Pending Payouts</Text>
        </View>
        
        <View style={styles.statItem}>
          <Text style={styles.statValue}>
            {transactions
              .filter(tx => tx.status === 'completed')
              .reduce((sum, tx) => sum + (tx.type !== 'payout' ? tx.amount : 0), 0)
              .toLocaleString()} KES
          </Text>
          <Text style={styles.statLabel}>Total Rewards</Text>
        </View>
      </View>
      
      <Text style={styles.sectionTitle}>Pending Payouts</Text>
      
      {pendingPayouts.length > 0 ? (
        <FlatList
          data={pendingPayouts}
          renderItem={renderTransactionItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <DollarSign size={60} color={colors.adminTextLight} />
          <Text style={styles.emptyText}>No pending payouts</Text>
        </View>
      )}
      
      <Text style={styles.sectionTitle}>All Transactions</Text>
      
      <FlatList
        data={transactions}
        renderItem={renderTransactionItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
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
    marginTop: theme.spacing.md,
  },
  listContent: {
    paddingBottom: theme.spacing.md,
  },
  transactionItem: {
    backgroundColor: colors.adminCard,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    overflow: 'hidden',
  },
  transactionHeader: {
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
  transactionInfo: {
    flex: 1,
  },
  transactionType: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.adminText,
    marginBottom: 4,
  },
  transactionDescription: {
    fontSize: 14,
    color: colors.adminTextLight,
    marginBottom: 4,
  },
  transactionDate: {
    fontSize: 12,
    color: colors.adminTextLight,
  },
  amountContainer: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  amount: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  incomeAmount: {
    color: colors.success,
  },
  payoutAmount: {
    color: colors.error,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  completedBadge: {
    backgroundColor: 'rgba(40, 167, 69, 0.1)',
  },
  pendingBadge: {
    backgroundColor: 'rgba(249, 199, 132, 0.1)',
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'capitalize',
  },
  actionContainer: {
    padding: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.adminBorder,
  },
  approveButton: {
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
  approveButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  emptyContainer: {
    padding: theme.spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.adminCard,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
  },
  emptyText: {
    fontSize: 16,
    color: colors.adminTextLight,
    marginTop: theme.spacing.md,
  },
});