import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { UserImage } from '@/types';
import { colors } from '@/constants/colors';
import { theme } from '@/constants/theme';

interface ImageItemProps {
  image: UserImage;
  onPress: (image: UserImage) => void;
}

export const ImageItem: React.FC<ImageItemProps> = ({ image, onPress }) => {
  const getStatusColor = () => {
    switch (image.status) {
      case 'approved':
        return colors.success;
      case 'rejected':
        return colors.error;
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
    <TouchableOpacity 
      style={styles.container} 
      activeOpacity={0.7}
      onPress={() => onPress(image)}
    >
      <Image source={{ uri: image.imageUrl }} style={styles.image} />
      
      <View style={styles.details}>
        <Text style={styles.description} numberOfLines={2}>
          {image.description}
        </Text>
        
        <View style={styles.footer}>
          <Text style={styles.date}>{formatDate(image.createdAt)}</Text>
          
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor() }]}>
            <Text style={styles.statusText}>{image.status}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.card,
    borderRadius: theme.borderRadius.md,
    overflow: 'hidden',
    marginBottom: theme.spacing.md,
    ...theme.shadows.small,
  },
  image: {
    width: '100%',
    height: 200,
    backgroundColor: colors.border,
  },
  details: {
    padding: theme.spacing.md,
  },
  description: {
    fontSize: 16,
    color: colors.text,
    marginBottom: theme.spacing.sm,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  date: {
    fontSize: 14,
    color: colors.textLight,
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