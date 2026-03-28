import React, { useEffect, useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  ActivityIndicator,
  TouchableOpacity,
  Alert
} from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { ArrowLeft, Award, CheckCircle, FileText, Play } from 'lucide-react-native';
import { useLessonStore } from '@/store/lessonStore';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/Button';
import { colors } from '@/constants/colors';
import { theme } from '@/constants/theme';
import { Image } from 'expo-image';

export default function LessonDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { lessons, completeLesson, isLoading } = useLessonStore();
  const { user } = useAuthStore();
  const [isCompleting, setIsCompleting] = useState(false);
  
  const lesson = lessons.find(l => l.id === id);
  const isCompleted = user?.completedLessons.includes(id || '');
  
  useEffect(() => {
    if (!lesson && !isLoading) {
      // Lesson not found, redirect back
      Alert.alert("Error", "Lesson not found");
      router.back();
    }
  }, [lesson, isLoading]);
  
  const handleCompleteLesson = async () => {
    if (!lesson) return;
    
    setIsCompleting(true);
    try {
      await completeLesson(lesson.id);
      Alert.alert(
        "Lesson Completed!",
        `Congratulations! You've earned ${lesson.rewardAmount} KES for completing this lesson.`,
        [{ text: "OK", onPress: () => router.back() }]
      );
    } catch (error) {
      Alert.alert(
        "Error",
        "There was an error marking this lesson as complete. Please try again."
      );
    } finally {
      setIsCompleting(false);
    }
  };
  
  if (isLoading || !lesson) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }
  
  return (
    <>
      <Stack.Screen 
        options={{
          title: lesson.title,
          headerLeft: () => (
            <TouchableOpacity 
              onPress={() => router.back()}
              style={styles.backButton}
            >
              <ArrowLeft size={24} color={colors.text} />
            </TouchableOpacity>
          ),
        }} 
      />
      
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.thumbnailContainer}>
          {lesson.thumbnail ? (
            <Image 
              source={{ uri: lesson.thumbnail }} 
              style={styles.thumbnail} 
              contentFit="cover"
            />
          ) : (
            <View style={styles.placeholderThumbnail}>
              {lesson.type === 'pdf' ? (
                <FileText size={60} color={colors.primary} />
              ) : (
                <Play size={60} color={colors.primary} />
              )}
            </View>
          )}
          
          <View style={styles.typeContainer}>
            {lesson.type === 'pdf' ? (
              <FileText size={16} color="#FFFFFF" />
            ) : (
              <Play size={16} color="#FFFFFF" />
            )}
            <Text style={styles.typeText}>{lesson.type.toUpperCase()}</Text>
          </View>
        </View>
        
        <View style={styles.content}>
          <Text style={styles.title}>{lesson.title}</Text>
          
          <View style={styles.metaInfo}>
            <View style={styles.levelBadge}>
              <Text style={styles.levelText}>Level {lesson.level}</Text>
            </View>
            
            {lesson.duration && (
              <Text style={styles.duration}>{lesson.duration}</Text>
            )}
            
            <View style={styles.rewardBadge}>
              <Award size={16} color={colors.text} />
              <Text style={styles.rewardText}>{lesson.rewardAmount} KES</Text>
            </View>
          </View>
          
          <Text style={styles.description}>{lesson.description}</Text>
          
          <View style={styles.contentSection}>
            <Text style={styles.sectionTitle}>Content</Text>
            <Text style={styles.contentText}>
              This is where the lesson content would be displayed. In a real app, this would be a PDF viewer or video player depending on the lesson type.
              
              {'\n\n'}For this demo, we're simulating the content with this text. In a production app, you would integrate with a PDF viewer library or video player component to display the actual content.
              
              {'\n\n'}The user would be able to read through the PDF or watch the video, and then mark the lesson as complete to earn their reward.
            </Text>
          </View>
          
          {isCompleted ? (
            <View style={styles.completedContainer}>
              <CheckCircle size={24} color={colors.success} />
              <Text style={styles.completedText}>
                You've completed this lesson
              </Text>
            </View>
          ) : (
            <Button
              title="Mark as Complete"
              onPress={handleCompleteLesson}
              isLoading={isCompleting}
              style={styles.completeButton}
            />
          )}
        </View>
      </ScrollView>
    </>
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
  backButton: {
    padding: 8,
  },
  thumbnailContainer: {
    position: 'relative',
    width: '100%',
    height: 200,
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  placeholderThumbnail: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  typeContainer: {
    position: 'absolute',
    top: 16,
    left: 16,
    backgroundColor: colors.primary,
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  typeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  content: {
    padding: theme.spacing.md,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: theme.spacing.md,
  },
  metaInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  levelBadge: {
    backgroundColor: colors.border,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginRight: theme.spacing.md,
  },
  levelText: {
    fontSize: 12,
    color: colors.text,
  },
  duration: {
    fontSize: 14,
    color: colors.textLight,
    marginRight: theme.spacing.md,
  },
  rewardBadge: {
    backgroundColor: colors.secondary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  rewardText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.text,
    marginLeft: 4,
  },
  description: {
    fontSize: 16,
    color: colors.text,
    lineHeight: 24,
    marginBottom: theme.spacing.lg,
  },
  contentSection: {
    marginBottom: theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: theme.spacing.sm,
  },
  contentText: {
    fontSize: 16,
    color: colors.text,
    lineHeight: 24,
  },
  completeButton: {
    marginTop: theme.spacing.md,
  },
  completedContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(40, 167, 69, 0.1)',
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginTop: theme.spacing.md,
  },
  completedText: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.success,
    marginLeft: theme.spacing.sm,
  },
});