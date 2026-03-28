import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { FileText, Play } from 'lucide-react-native';
import { Lesson } from '@/types';
import { Card } from './Card';
import { colors } from '@/constants/colors';
import { theme } from '@/constants/theme';

interface LessonCardProps {
  lesson: Lesson;
  onPress: (lesson: Lesson) => void;
  completed?: boolean;
}

export const LessonCard: React.FC<LessonCardProps> = ({
  lesson,
  onPress,
  completed = false,
}) => {
  return (
    <TouchableOpacity 
      activeOpacity={0.7}
      onPress={() => onPress(lesson)}
    >
      <Card style={styles.card}>
        <View style={styles.content}>
          <View style={styles.thumbnailContainer}>
            {lesson.thumbnail ? (
              <Image 
                source={{ uri: lesson.thumbnail }} 
                style={styles.thumbnail} 
                resizeMode="cover"
              />
            ) : (
              <View style={styles.placeholderThumbnail}>
                {lesson.type === 'pdf' ? (
                  <FileText size={24} color={colors.primary} />
                ) : (
                  <Play size={24} color={colors.primary} />
                )}
              </View>
            )}
            <View style={styles.typeContainer}>
              {lesson.type === 'pdf' ? (
                <FileText size={14} color="#FFFFFF" />
              ) : (
                <Play size={14} color="#FFFFFF" />
              )}
              <Text style={styles.typeText}>{lesson.type.toUpperCase()}</Text>
            </View>
          </View>
          
          <View style={styles.details}>
            <Text style={styles.title} numberOfLines={2}>{lesson.title}</Text>
            <Text style={styles.description} numberOfLines={2}>{lesson.description}</Text>
            
            <View style={styles.footer}>
              <View style={styles.metaInfo}>
                <Text style={styles.level}>Level {lesson.level}</Text>
                {lesson.duration && (
                  <Text style={styles.duration}>{lesson.duration}</Text>
                )}
              </View>
              
              <View style={styles.reward}>
                <Text style={styles.rewardText}>
                  {completed ? "Completed" : `${lesson.rewardAmount} KES`}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 0,
    overflow: 'hidden',
  },
  content: {
    flexDirection: 'row',
  },
  thumbnailContainer: {
    width: 100,
    height: 120,
    position: 'relative',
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
    top: 8,
    left: 8,
    backgroundColor: colors.primary,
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
  details: {
    flex: 1,
    padding: theme.spacing.md,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: colors.textLight,
    marginBottom: 8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 'auto',
  },
  metaInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  level: {
    fontSize: 12,
    color: colors.textLight,
    backgroundColor: colors.border,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  duration: {
    fontSize: 12,
    color: colors.textLight,
    marginLeft: 8,
  },
  reward: {
    backgroundColor: colors.secondary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  rewardText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.text,
  },
});