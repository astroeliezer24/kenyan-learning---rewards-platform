import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Switch
} from 'react-native';
import { Save, DollarSign, Award, Users } from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { theme } from '@/constants/theme';
import { AppSettings } from '@/types';

// Mock app settings
const mockSettings: AppSettings = {
  registrationFee: 500,
  referralCommission: 200,
  levelRewards: {
    1: 100,
    2: 250,
    3: 500,
    4: 750,
    5: 1000,
  }
};

export default function AppSettingsScreen() {
  const [settings, setSettings] = useState<AppSettings | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [autoPayouts, setAutoPayouts] = useState(false);
  
  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setSettings(mockSettings);
      setIsLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);
  
  const handleSaveSettings = () => {
    if (!settings) return;
    
    setIsSaving(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      Alert.alert("Success", "Settings saved successfully");
    }, 1000);
  };
  
  const updateSetting = (key: keyof AppSettings, value: any) => {
    if (!settings) return;
    
    setSettings({
      ...settings,
      [key]: value
    });
  };
  
  const updateLevelReward = (level: number, amount: number) => {
    if (!settings) return;
    
    setSettings({
      ...settings,
      levelRewards: {
        ...settings.levelRewards,
        [level]: amount
      }
    });
  };
  
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.adminPrimary} />
        <Text style={styles.loadingText}>Loading settings...</Text>
      </View>
    );
  }
  
  if (!settings) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Failed to load settings</Text>
      </View>
    );
  }
  
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>General Settings</Text>
        
        <View style={styles.settingItem}>
          <View style={styles.settingLabelContainer}>
            <DollarSign size={20} color={colors.adminPrimary} style={styles.settingIcon} />
            <Text style={styles.settingLabel}>Registration Fee (KES)</Text>
          </View>
          <TextInput
            style={styles.settingInput}
            value={settings.registrationFee.toString()}
            onChangeText={(text) => updateSetting('registrationFee', parseInt(text) || 0)}
            keyboardType="numeric"
          />
        </View>
        
        <View style={styles.settingItem}>
          <View style={styles.settingLabelContainer}>
            <Users size={20} color={colors.adminPrimary} style={styles.settingIcon} />
            <Text style={styles.settingLabel}>Referral Commission (KES)</Text>
          </View>
          <TextInput
            style={styles.settingInput}
            value={settings.referralCommission.toString()}
            onChangeText={(text) => updateSetting('referralCommission', parseInt(text) || 0)}
            keyboardType="numeric"
          />
        </View>
        
        <View style={styles.settingItem}>
          <View style={styles.settingLabelContainer}>
            <DollarSign size={20} color={colors.adminPrimary} style={styles.settingIcon} />
            <Text style={styles.settingLabel}>Automatic Payouts</Text>
          </View>
          <Switch
            value={autoPayouts}
            onValueChange={setAutoPayouts}
            trackColor={{ false: colors.adminBorder, true: colors.adminPrimary }}
            thumbColor="#FFFFFF"
          />
        </View>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Level Rewards</Text>
        <Text style={styles.sectionDescription}>
          Set the reward amount (KES) for completing each level
        </Text>
        
        {Object.entries(settings.levelRewards).map(([level, amount]) => (
          <View style={styles.settingItem} key={`level-${level}`}>
            <View style={styles.settingLabelContainer}>
              <Award size={20} color={colors.adminPrimary} style={styles.settingIcon} />
              <Text style={styles.settingLabel}>Level {level} Reward</Text>
            </View>
            <TextInput
              style={styles.settingInput}
              value={amount.toString()}
              onChangeText={(text) => updateLevelReward(parseInt(level), parseInt(text) || 0)}
              keyboardType="numeric"
            />
          </View>
        ))}
        
        <TouchableOpacity style={styles.addLevelButton}>
          <Text style={styles.addLevelButtonText}>Add New Level</Text>
        </TouchableOpacity>
      </View>
      
      <TouchableOpacity 
        style={styles.saveButton}
        onPress={handleSaveSettings}
        disabled={isSaving}
      >
        {isSaving ? (
          <ActivityIndicator size="small" color="#FFFFFF" />
        ) : (
          <>
            <Save size={20} color="#FFFFFF" style={styles.saveIcon} />
            <Text style={styles.saveButtonText}>Save Settings</Text>
          </>
        )}
      </TouchableOpacity>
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
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.adminBackground,
  },
  errorText: {
    color: colors.error,
    fontSize: 16,
  },
  section: {
    backgroundColor: colors.adminCard,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.adminText,
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 14,
    color: colors.adminTextLight,
    marginBottom: theme.spacing.md,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.adminBorder,
  },
  settingLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    marginRight: theme.spacing.sm,
  },
  settingLabel: {
    fontSize: 16,
    color: colors.adminText,
  },
  settingInput: {
    backgroundColor: 'rgba(74, 111, 165, 0.1)',
    borderRadius: theme.borderRadius.sm,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 8,
    width: 100,
    textAlign: 'center',
    color: colors.adminText,
    fontSize: 16,
  },
  addLevelButton: {
    marginTop: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.adminPrimary,
    borderRadius: theme.borderRadius.md,
    borderStyle: 'dashed',
  },
  addLevelButtonText: {
    color: colors.adminPrimary,
    fontWeight: 'bold',
  },
  saveButton: {
    backgroundColor: colors.adminPrimary,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.xl,
  },
  saveIcon: {
    marginRight: theme.spacing.sm,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});