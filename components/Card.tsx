import React, { ReactNode } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { theme } from '@/constants/theme';

interface CardProps {
  children: ReactNode;
  style?: ViewStyle;
  elevation?: 'none' | 'small' | 'medium' | 'large';
}

export const Card: React.FC<CardProps> = ({
  children,
  style,
  elevation = 'small',
}) => {
  const getShadowStyle = () => {
    switch (elevation) {
      case 'none':
        return {};
      case 'medium':
        return theme.shadows.medium;
      case 'large':
        return theme.shadows.large;
      default:
        return theme.shadows.small;
    }
  };

  return (
    <View style={[styles.card, getShadowStyle(), style]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginVertical: theme.spacing.sm,
  },
});