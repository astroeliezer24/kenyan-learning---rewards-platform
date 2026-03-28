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
import { CheckCircle, XCircle, Image as ImageIcon } from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { theme } from '@/constants/theme';
import { UserImage } from '@/types';
import { Image } from 'expo-image';

// Mock images data
const mockImages: UserImage[] = [
  {
    id: "img-1",
    userId: "user-123",
    imageUrl: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0",
    description: "My first campaign with Brand X",
    status: "approved",
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "img-2",
    userId: "user-123",
    imageUrl: "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb",
    description: "Working on my content strategy",
    status: "pending",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "img-3",
    userId: "user-456",
    imageUrl: "https://images.unsplash.com/photo-1611162618479-ee3d24aaef0b",
    description: "My latest product review",
    status: "pending",
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "img-4",
    userId: "user-789",
    imageUrl: "https://images.unsplash.com/photo-1611162618350-b3856e7a3924",
    description: "Behind the scenes of my latest shoot",
    status: "pending",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "img-5",
    userId: "user-456",
    imageUrl: "https://images.unsplash.com/photo-1611162617263-4ec3d22b6a64",
    description: "Collaboration with local brand",
    status: "rejected",
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export default function ImageApprovals() {
  const [images, setImages] = useState<UserImage[]>([]);
  const [pendingImages, setPendingImages] = useState<UserImage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setImages(mockImages);
      setPendingImages(mockImages.filter(img => img.status === 'pending'));
      setIsLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);
  
  const handleApproveImage = (image: UserImage) => {
    // Update the image status
    const updatedImages = images.map(img => 
      img.id === image.id ? { ...img, status: 'approved' as const } : img
    );
    setImages(updatedImages);
    setPendingImages(updatedImages.filter(img => img.status === 'pending'));
    
    Alert.alert("Success", "Image approved successfully");
  };
  
  const handleRejectImage = (image: UserImage) => {
    // Update the image status
    const updatedImages = images.map(img => 
      img.id === image.id ? { ...img, status: 'rejected' as const } : img
    );
    setImages(updatedImages);
    setPendingImages(updatedImages.filter(img => img.status === 'pending'));
    
    Alert.alert("Success", "Image rejected successfully");
  };
  
  const renderImageItem = ({ item }: { item: UserImage }) => (
    <View style={styles.imageItem}>
      <Image 
        source={{ uri: item.imageUrl }} 
        style={styles.image} 
        contentFit="cover"
      />
      
      <View style={styles.imageInfo}>
        <Text style={styles.imageDescription}>{item.description}</Text>
        <Text style={styles.imageDate}>
          Uploaded: {new Date(item.createdAt).toLocaleDateString()}
        </Text>
        <Text style={styles.imageUser}>User ID: {item.userId}</Text>
      </View>
      
      <View style={styles.imageActions}>
        <TouchableOpacity 
          style={[styles.actionButton, styles.approveButton]}
          onPress={() => handleApproveImage(item)}
        >
          <CheckCircle size={20} color="#FFFFFF" />
          <Text style={styles.actionButtonText}>Approve</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.actionButton, styles.rejectButton]}
          onPress={() => handleRejectImage(item)}
        >
          <XCircle size={20} color="#FFFFFF" />
          <Text style={styles.actionButtonText}>Reject</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
  
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.adminPrimary} />
        <Text style={styles.loadingText}>Loading images...</Text>
      </View>
    );
  }
  
  return (
    <View style={styles.container}>
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{images.length}</Text>
          <Text style={styles.statLabel}>Total Images</Text>
        </View>
        
        <View style={styles.statItem}>
          <Text style={styles.statValue}>
            {images.filter(img => img.status === 'pending').length}
          </Text>
          <Text style={styles.statLabel}>Pending</Text>
        </View>
        
        <View style={styles.statItem}>
          <Text style={styles.statValue}>
            {images.filter(img => img.status === 'approved').length}
          </Text>
          <Text style={styles.statLabel}>Approved</Text>
        </View>
      </View>
      
      <Text style={styles.sectionTitle}>Pending Approvals</Text>
      
      <FlatList
        data={pendingImages}
        renderItem={renderImageItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <ImageIcon size={60} color={colors.adminTextLight} />
            <Text style={styles.emptyText}>No pending images to approve</Text>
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
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.adminText,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: colors.adminTextLight,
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
  imageItem: {
    backgroundColor: colors.adminCard,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 200,
    backgroundColor: colors.adminBorder,
  },
  imageInfo: {
    padding: theme.spacing.md,
  },
  imageDescription: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.adminText,
    marginBottom: 8,
  },
  imageDate: {
    fontSize: 14,
    color: colors.adminTextLight,
    marginBottom: 4,
  },
  imageUser: {
    fontSize: 14,
    color: colors.adminTextLight,
  },
  imageActions: {
    flexDirection: 'row',
    padding: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.adminBorder,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
    marginHorizontal: 4,
  },
  approveButton: {
    backgroundColor: colors.success,
  },
  rejectButton: {
    backgroundColor: colors.error,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginLeft: 8,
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