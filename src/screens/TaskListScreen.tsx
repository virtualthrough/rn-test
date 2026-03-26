import React, {useMemo, useState} from 'react';
import {FlatList, Pressable, StyleSheet, Text, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

import {TaskComposer} from '../components/TaskComposer';
import {TaskItem} from '../components/TaskItem';
import {EmptyState} from '../components/EmptyState';
import {useTasks} from '../context/TasksContext';
import {colors, radius, spacing} from '../theme';
import {RootStackParamList} from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'TaskList'>;

export function TaskListScreen({navigation}: Props) {
  const {addTask, removeTask, tasks, toggleTask} = useTasks();
  const [isComposerVisible, setComposerVisible] = useState(false);

  const completedCount = useMemo(
    () => tasks.filter(task => task.status === 'done').length,
    [tasks],
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        contentContainerStyle={styles.contentContainer}
        data={tasks}
        keyExtractor={item => item.id}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={<EmptyState />}
        ListHeaderComponent={
          <View>
            <View style={styles.heroCard}>
              <Text style={styles.eyebrow}>React Native Assignment</Text>
              <Text style={styles.title}>Task List</Text>
              <Text style={styles.subtitle}>
                Manage tasks, update status, and review details in a simple two-screen app.
              </Text>
              <View style={styles.summaryRow}>
                <View style={styles.summaryChip}>
                  <Text style={styles.summaryLabel}>Total</Text>
                  <Text style={styles.summaryValue}>{tasks.length}</Text>
                </View>
                <View style={styles.summaryChip}>
                  <Text style={styles.summaryLabel}>Completed</Text>
                  <Text style={styles.summaryValue}>{completedCount}</Text>
                </View>
              </View>
              <Pressable
                onPress={() => setComposerVisible(current => !current)}
                style={styles.addButton}>
                <Text style={styles.addButtonText}>
                  {isComposerVisible ? 'Hide composer' : 'Add new task'}
                </Text>
              </Pressable>
            </View>
            {isComposerVisible ? (
              <TaskComposer
                onCancel={() => setComposerVisible(false)}
                onSubmit={(title, description) => {
                  addTask({title, description});
                  setComposerVisible(false);
                }}
              />
            ) : null}
          </View>
        }
        renderItem={({item}) => (
          <TaskItem
            task={item}
            onDelete={() => removeTask(item.id)}
            onPress={() => navigation.navigate('TaskDetail', {taskId: item.id})}
            onToggle={() => toggleTask(item.id)}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: colors.background,
    flex: 1,
  },
  contentContainer: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
  },
  heroCard: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.lg,
  },
  eyebrow: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: spacing.sm,
    textTransform: 'uppercase',
  },
  title: {
    color: colors.text,
    fontSize: 30,
    fontWeight: '800',
    marginBottom: spacing.sm,
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 22,
    marginBottom: spacing.md,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  summaryChip: {
    backgroundColor: colors.cardMuted,
    borderRadius: radius.md,
    flex: 1,
    padding: spacing.md,
  },
  summaryLabel: {
    color: colors.textMuted,
    fontSize: 13,
    marginBottom: 4,
  },
  summaryValue: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '800',
  },
  addButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },
});
