import React, { useEffect, useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  Share,
  ActivityIndicator,
  TextInput
} from 'react-native';
import { Copy, Share2, Users } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { useReferralStore } from '@/store/referralStore';
import { useAuthStore } from '@/store/authStore';
import { ReferralItem } from '@/components/ReferralItem';
import { Card } from '@/components/Card';
import { EmptyState } from '@/components/EmptyState';
import { colors } from '@/constants/colors';
import { theme } from '@/constants/theme';
import { Platform } from 'react-native';

export default function ReferralsScreen() {
  const { referrals, fetchReferrals, isLoading } = useReferralStore();
  const { user } = useAuthStore();
  const [copied, setCopied] = useState(false);
  
  useEffect(() => {
    fetchReferrals();
  }, []);
  
  const referralLink = `https://influencehub.com/register?ref=${user?.referralCode}`;
  
  const copyToClipboard = () => {
    // In a real app, this would use Clipboard.setString
    console.log("Copied to clipboard:", referralLink);
    setCopied(true);
    
    if (Platform.OS !== 'web') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };
  
  const shareReferralLink = async () => {
    try {
      await Share.share({
        message: `Join InfluenceHub using my referral code: ${user?.referralCode}. Sign up here: ${referralLink}`,
      });
    } catch (error) {
      console.error("Error sharing:", error);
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
      <Card style={styles.referralCard}>
        <Text style={styles.referralTitle}>Your Referral Code</Text>
        <Text style={styles.referralDescription}>
          Share your referral code with friends and earn 200 KES for each person who joins.
        </Text>
        
        <View style={styles.codeContainer}>
          <TextInput
            value={user?.referralCode}
            style={styles.codeInput}
            editable={false}
            selectTextOnFocus
          />
          <TouchableOpacity 
            style={styles.copyButton}
            onPress={copyToClipboard}
          >
            <Copy size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
        
        {copied && (
          <Text style={styles.copiedText}>Copied to clipboard!</Text>
        )}
        
        <TouchableOpacity 
          style={styles.shareButton}
          onPress={shareReferralLink}
        >
          <Share2 size={20} color="#FFFFFF" style={styles.shareIcon} />
          <Text style={styles.shareText}>Share Your Referral Link</Text>
        </TouchableOpacity>
      </Card>
      
      <View style={styles.statsCard}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{referrals.length}</Text>
          <Text style={styles.statLabel}>Total Referrals</Text>
        </View>
        
        <View style={styles.statDivider} />
        
        <View style={styles.statItem}>
          <Text style={styles.statValue}>
            {referrals.reduce((sum, ref) => sum + ref.commission, 0)} KES
          </Text>
          <Text style={styles.statLabel}>Total Earned</Text>
        </View>
      </View>
      
      <Text style={styles.sectionTitle}>Your Referrals</Text>
      
      {referrals.length > 0 ? (
        <FlatList
          data={referrals}
          renderItem={({ item }) => <ReferralItem referral={item} />}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <EmptyState
          title="No Referrals Yet"
          message="Share your referral code with friends to start earning rewards!"
          icon={<Users size={60} color={colors.primary} />}
          buttonTitle="Share Now"
          onButtonPress={shareReferralLink}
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
  referralCard: {
    backgroundColor: colors.card,
    marginBottom: theme.spacing.md,
  },
  referralTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: theme.spacing.sm,
  },
  referralDescription: {
    fontSize: 14,
    color: colors.textLight,
    marginBottom: theme.spacing.md,
  },
  codeContainer: {
    flexDirection: 'row',
    marginBottom: theme.spacing.sm,
  },
  codeInput: {
    flex: 1,
    backgroundColor: colors.border,
    borderTopLeftRadius: theme.borderRadius.md,
    borderBottomLeftRadius: theme.borderRadius.md,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
  },
  copyButton: {
    backgroundColor: colors.primary,
    borderTopRightRadius: theme.borderRadius.md,
    borderBottomRightRadius: theme.borderRadius.md,
    paddingHorizontal: theme.spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  copiedText: {
    fontSize: 12,
    color: colors.success,
    marginBottom: theme.spacing.sm,
  },
  shareButton: {
    backgroundColor: colors.secondary,
    borderRadius: theme.borderRadius.md,
    paddingVertical: theme.spacing.sm,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  shareIcon: {
    marginRight: theme.spacing.sm,
  },
  shareText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
  },
  statsCard: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    ...theme.shadows.small,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: colors.textLight,
  },
  statDivider: {
    width: 1,
    height: '80%',
    backgroundColor: colors.border,
    alignSelf: 'center',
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