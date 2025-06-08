import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { FileQuestion } from 'lucide-react-native';
import { useLessonStore } from '@/store/lessonStore';
import { useAuthStore } from '@/store/authStore';
import { LessonCard } from '@/components/LessonCard';
import { EmptyState } from '@/components/EmptyState';
import { colors } from '@/constants/colors';
import { theme } from '@/constants/theme';
import { Lesson } from '@/types';

export default function LearnScreen() {
  const router = useRouter();
  const { lessons, fetchLessons, isLoading } = useLessonStore();
  const { user } = useAuthStore();
  const [activeLevel, setActiveLevel] = useState<number>(user?.level || 1);
  
  useEffect(() => {
    fetchLessons();
  }, []);
  
  const filteredLessons = lessons.filter(lesson => lesson.level === activeLevel);
  
  const navigateToLesson = (lesson: Lesson) => {
    router.push(`/lesson/${lesson.id}`);
  };
  
  const renderLessonItem = ({ item }: { item: Lesson }) => {
    const isCompleted = user?.completedLessons.includes(item.id);
    return (
      <LessonCard 
        lesson={item} 
        onPress={navigateToLesson}
        completed={isCompleted}
      />
    );
  };
  
  const renderLevelTab = (level: number) => {
    const isActive = level === activeLevel;
    return (
      <View 
        style={[
          styles.levelTab, 
          isActive && styles.activeTab
        ]}
        key={`level-${level}`}
      >
        <Text 
          style={[
            styles.levelTabText,
            isActive && styles.activeTabText
          ]}
          onPress={() => setActiveLevel(level)}
        >
          Level {level}
        </Text>
      </View>
    );
  };
  
  // Get unique levels from lessons
  const levels = [...new Set(lessons.map(lesson => lesson.level))].sort();
  
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }
  
  return (
    <View style={styles.container}>
      <View style={styles.levelTabs}>
        {levels.map(renderLevelTab)}
      </View>
      
      {filteredLessons.length > 0 ? (
        <FlatList
          data={filteredLessons}
          renderItem={renderLessonItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <EmptyState
          title="No Lessons Found"
          message={`There are no lessons available for Level ${activeLevel} yet. Check back soon!`}
          icon={<FileQuestion size={60} color={colors.primary} />}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  levelTabs: {
    flexDirection: 'row',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  levelTab: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    marginRight: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
  },
  activeTab: {
    backgroundColor: colors.primary,
  },
  levelTabText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.text,
  },
  activeTabText: {
    color: '#FFFFFF',
  },
  listContent: {
    padding: theme.spacing.md,
  },
});