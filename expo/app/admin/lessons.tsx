import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  TextInput,
  ActivityIndicator,
  Alert
} from 'react-native';
import { Search, Filter, FileText, Play, Edit, Trash, Plus } from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { theme } from '@/constants/theme';
import { Lesson } from '@/types';
import { Image } from 'expo-image';

// Mock lessons data
const mockLessons: Lesson[] = [
  {
    id: "lesson-1",
    title: "Introduction to Influencer Marketing",
    description: "Learn the basics of influencer marketing and how to get started.",
    level: 1,
    type: "video",
    url: "https://example.com/videos/intro.mp4",
    rewardAmount: 100,
    thumbnail: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7",
    duration: "15 min",
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "lesson-2",
    title: "Building Your Personal Brand",
    description: "Discover how to create a compelling personal brand that attracts followers.",
    level: 1,
    type: "pdf",
    url: "https://example.com/pdfs/personal-brand.pdf",
    rewardAmount: 150,
    thumbnail: "https://images.unsplash.com/photo-1557804506-669a67965ba0",
    duration: "20 min",
    createdAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "lesson-3",
    title: "Content Creation Strategies",
    description: "Learn effective strategies for creating engaging content.",
    level: 1,
    type: "video",
    url: "https://example.com/videos/content-creation.mp4",
    rewardAmount: 200,
    thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    duration: "25 min",
    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "lesson-4",
    title: "Monetization Techniques",
    description: "Discover various ways to monetize your influence.",
    level: 2,
    type: "pdf",
    url: "https://example.com/pdfs/monetization.pdf",
    rewardAmount: 250,
    thumbnail: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e",
    duration: "30 min",
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "lesson-5",
    title: "Working with Brands",
    description: "Learn how to approach and collaborate with brands effectively.",
    level: 2,
    type: "video",
    url: "https://example.com/videos/brand-collaboration.mp4",
    rewardAmount: 300,
    thumbnail: "https://images.unsplash.com/photo-1563986768609-322da13575f3",
    duration: "35 min",
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export default function ManageLessons() {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [filteredLessons, setFilteredLessons] = useState<Lesson[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setLessons(mockLessons);
      setFilteredLessons(mockLessons);
      setIsLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);
  
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredLessons(lessons);
    } else {
      const query = searchQuery.toLowerCase();
      const filtered = lessons.filter(
        lesson => 
          lesson.title.toLowerCase().includes(query) || 
          lesson.description.toLowerCase().includes(query)
      );
      setFilteredLessons(filtered);
    }
  }, [searchQuery, lessons]);
  
  const handleEditLesson = (lesson: Lesson) => {
    Alert.alert(
      "Edit Lesson",
      `Edit ${lesson.title}`,
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Edit",
          onPress: () => console.log("Edit lesson:", lesson.id)
        }
      ]
    );
  };
  
  const handleDeleteLesson = (lesson: Lesson) => {
    Alert.alert(
      "Delete Lesson",
      `Are you sure you want to delete "${lesson.title}"?`,
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Delete",
          onPress: () => {
            // Simulate deletion
            const updatedLessons = lessons.filter(l => l.id !== lesson.id);
            setLessons(updatedLessons);
            setFilteredLessons(updatedLessons);
            Alert.alert("Success", "Lesson deleted successfully");
          },
          style: "destructive"
        }
      ]
    );
  };
  
  const handleAddLesson = () => {
    Alert.alert(
      "Add Lesson",
      "Create a new lesson",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Create",
          onPress: () => console.log("Create new lesson")
        }
      ]
    );
  };
  
  const renderLessonItem = ({ item }: { item: Lesson }) => (
    <View style={styles.lessonItem}>
      <View style={styles.lessonHeader}>
        <View style={styles.thumbnailContainer}>
          {item.thumbnail ? (
            <Image 
              source={{ uri: item.thumbnail }} 
              style={styles.thumbnail} 
              contentFit="cover"
            />
          ) : (
            <View style={styles.placeholderThumbnail}>
              {item.type === 'pdf' ? (
                <FileText size={24} color={colors.adminPrimary} />
              ) : (
                <Play size={24} color={colors.adminPrimary} />
              )}
            </View>
          )}
          
          <View style={styles.typeContainer}>
            {item.type === 'pdf' ? (
              <FileText size={14} color="#FFFFFF" />
            ) : (
              <Play size={14} color="#FFFFFF" />
            )}
            <Text style={styles.typeText}>{item.type.toUpperCase()}</Text>
          </View>
        </View>
        
        <View style={styles.lessonInfo}>
          <Text style={styles.lessonTitle} numberOfLines={2}>{item.title}</Text>
          <Text style={styles.lessonDescription} numberOfLines={2}>{item.description}</Text>
          
          <View style={styles.lessonMeta}>
            <Text style={styles.lessonMetaItem}>Level {item.level}</Text>
            <Text style={styles.lessonMetaItem}>{item.rewardAmount} KES</Text>
            {item.duration && (
              <Text style={styles.lessonMetaItem}>{item.duration}</Text>
            )}
          </View>
        </View>
      </View>
      
      <View style={styles.lessonActions}>
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => handleEditLesson(item)}
        >
          <Edit size={18} color={colors.adminPrimary} />
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => handleDeleteLesson(item)}
        >
          <Trash size={18} color={colors.error} />
        </TouchableOpacity>
      </View>
    </View>
  );
  
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.adminPrimary} />
        <Text style={styles.loadingText}>Loading lessons...</Text>
      </View>
    );
  }
  
  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Search size={20} color={colors.adminTextLight} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search lessons..."
            placeholderTextColor={colors.adminTextLight}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        
        <TouchableOpacity style={styles.filterButton}>
          <Filter size={20} color={colors.adminPrimary} />
        </TouchableOpacity>
      </View>
      
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{lessons.length}</Text>
          <Text style={styles.statLabel}>Total Lessons</Text>
        </View>
        
        <View style={styles.statItem}>
          <Text style={styles.statValue}>
            {lessons.filter(lesson => lesson.type === 'video').length}
          </Text>
          <Text style={styles.statLabel}>Videos</Text>
        </View>
        
        <View style={styles.statItem}>
          <Text style={styles.statValue}>
            {lessons.filter(lesson => lesson.type === 'pdf').length}
          </Text>
          <Text style={styles.statLabel}>PDFs</Text>
        </View>
      </View>
      
      <FlatList
        data={filteredLessons}
        renderItem={renderLessonItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No lessons found</Text>
          </View>
        }
      />
      
      <TouchableOpacity 
        style={styles.addButton}
        onPress={handleAddLesson}
      >
        <Plus size={20} color="#FFFFFF" style={styles.addIcon} />
        <Text style={styles.addButtonText}>Add New Lesson</Text>
      </TouchableOpacity>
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
  searchContainer: {
    flexDirection: 'row',
    marginBottom: theme.spacing.md,
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.adminCard,
    borderRadius: theme.borderRadius.md,
    paddingHorizontal: theme.spacing.md,
    marginRight: theme.spacing.sm,
  },
  searchIcon: {
    marginRight: theme.spacing.sm,
  },
  searchInput: {
    flex: 1,
    height: 48,
    color: colors.adminText,
    fontSize: 16,
  },
  filterButton: {
    width: 48,
    height: 48,
    backgroundColor: colors.adminCard,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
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
  listContent: {
    paddingBottom: theme.spacing.md,
  },
  lessonItem: {
    backgroundColor: colors.adminCard,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    overflow: 'hidden',
  },
  lessonHeader: {
    flexDirection: 'row',
    padding: theme.spacing.md,
  },
  thumbnailContainer: {
    width: 80,
    height: 80,
    borderRadius: theme.borderRadius.sm,
    overflow: 'hidden',
    position: 'relative',
    marginRight: theme.spacing.md,
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  placeholderThumbnail: {
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(74, 111, 165, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  typeContainer: {
    position: 'absolute',
    top: 4,
    left: 4,
    backgroundColor: colors.adminPrimary,
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    flexDirection: 'row',
    alignItems: 'center',
  },
  typeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  lessonInfo: {
    flex: 1,
  },
  lessonTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.adminText,
    marginBottom: 4,
  },
  lessonDescription: {
    fontSize: 14,
    color: colors.adminTextLight,
    marginBottom: 8,
  },
  lessonMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  lessonMetaItem: {
    fontSize: 12,
    color: colors.adminTextLight,
    backgroundColor: 'rgba(74, 111, 165, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 4,
  },
  lessonActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    padding: theme.spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.adminBorder,
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(74, 111, 165, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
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
  },
  addButton: {
    backgroundColor: colors.adminPrimary,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addIcon: {
    marginRight: theme.spacing.sm,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});