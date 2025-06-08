import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowRight, Award, BookOpen, Users } from 'lucide-react-native';
import { useAuthStore } from '@/store/authStore';
import { useLessonStore } from '@/store/lessonStore';
import { Card } from '@/components/Card';
import { ProgressCard } from '@/components/ProgressCard';
import { LessonCard } from '@/components/LessonCard';
import { colors } from '@/constants/colors';
import { theme } from '@/constants/theme';

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { lessons, fetchLessons } = useLessonStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      await fetchLessons();
      setIsLoading(false);
    };
    
    loadData();
  }, []);

  // Filter lessons for the current user's level
  const currentLevelLessons = lessons.filter(lesson => lesson.level === user?.level);
  
  // Get the next lesson (first incomplete lesson)
  const nextLesson = currentLevelLessons.find(
    lesson => !user?.completedLessons.includes(lesson.id)
  );

  const navigateToLesson = (lessonId: string) => {
    router.push(`/lesson/${lessonId}`);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, {user?.name?.split(' ')[0] || 'User'}</Text>
          <Text style={styles.subtitle}>Welcome to InfluenceHub</Text>
        </View>
        
        <Image 
          source={{ uri: user?.profileImage || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop' }} 
          style={styles.avatar}
        />
      </View>
      
      <ProgressCard 
        level={user?.level || 1}
        completedLessons={user?.completedLessons.length || 0}
        totalLessons={currentLevelLessons.length}
        points={user?.points || 0}
      />
      
      {nextLesson && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Continue Learning</Text>
          <LessonCard 
            lesson={nextLesson}
            onPress={() => navigateToLesson(nextLesson.id)}
          />
          <TouchableOpacity 
            style={styles.viewAllButton}
            onPress={() => router.push('/learn')}
          >
            <Text style={styles.viewAllText}>View all lessons</Text>
            <ArrowRight size={16} color={colors.primary} />
          </TouchableOpacity>
        </View>
      )}
      
      <View style={styles.statsContainer}>
        <Card style={styles.statCard}>
          <View style={styles.statIconContainer}>
            <BookOpen size={24} color={colors.primary} />
          </View>
          <Text style={styles.statValue}>{user?.completedLessons.length || 0}</Text>
          <Text style={styles.statLabel}>Lessons Completed</Text>
        </Card>
        
        <Card style={styles.statCard}>
          <View style={styles.statIconContainer}>
            <Award size={24} color={colors.secondary} />
          </View>
          <Text style={styles.statValue}>{user?.level || 1}</Text>
          <Text style={styles.statLabel}>Current Level</Text>
        </Card>
        
        <Card style={styles.statCard}>
          <View style={styles.statIconContainer}>
            <Users size={24} color={colors.success} />
          </View>
          <Text style={styles.statValue}>0</Text>
          <Text style={styles.statLabel}>Referrals</Text>
        </Card>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Earn More</Text>
        <Card style={styles.earnCard}>
          <View style={styles.earnCardContent}>
            <View>
              <Text style={styles.earnCardTitle}>Refer a Friend</Text>
              <Text style={styles.earnCardDescription}>
                Earn 200 KES for each friend who joins using your referral code.
              </Text>
            </View>
            <TouchableOpacity 
              style={styles.earnCardButton}
              onPress={() => router.push('/referrals')}
            >
              <Text style={styles.earnCardButtonText}>Share</Text>
            </TouchableOpacity>
          </View>
        </Card>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingTop: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textLight,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.border,
  },
  section: {
    marginTop: theme.spacing.lg,
    paddingHorizontal: theme.spacing.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: theme.spacing.sm,
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingVertical: theme.spacing.sm,
  },
  viewAllText: {
    fontSize: 14,
    color: colors.primary,
    marginRight: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.md,
    marginTop: theme.spacing.lg,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 4,
    paddingVertical: theme.spacing.md,
  },
  statIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.sm,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textLight,
    textAlign: 'center',
  },
  earnCard: {
    backgroundColor: colors.primary,
  },
  earnCardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  earnCardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  earnCardDescription: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
    maxWidth: '80%',
  },
  earnCardButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  earnCardButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.primary,
  },
});