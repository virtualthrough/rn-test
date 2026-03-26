import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';

import {Task} from '../types/task';
import {colors, radius, spacing} from '../theme';

type TaskItemProps = {
  task: Task;
  onPress: () => void;
  onToggle: () => void;
  onDelete: () => void;
};

export function TaskItem({task, onPress, onToggle, onDelete}: TaskItemProps) {
  const isDone = task.status === 'done';

  return (
    <View style={styles.card}>
      <Pressable onPress={onPress} style={styles.body}>
        <View style={styles.bodyHeader}>
          <Text style={styles.title}>{task.title}</Text>
          <View style={[styles.statusPill, isDone ? styles.donePill : styles.pendingPill]}>
            <Text style={[styles.statusText, isDone ? styles.doneText : styles.pendingText]}>
              {isDone ? 'Done' : 'Not Done'}
            </Text>
          </View>
        </View>
        <Text style={styles.description} numberOfLines={2}>
          {task.description || 'No description provided.'}
        </Text>
        <Text style={styles.linkText}>Tap to view details</Text>
      </Pressable>
      <View style={styles.actionsRow}>
        <Pressable onPress={onToggle} style={[styles.actionButton, styles.primaryAction]}>
          <Text style={styles.primaryActionText}>{isDone ? 'Mark Not Done' : 'Mark Done'}</Text>
        </Pressable>
        <Pressable onPress={onDelete} style={[styles.actionButton, styles.deleteAction]}>
          <Text style={styles.deleteActionText}>Delete</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radius.md,
    borderWidth: 1,
    marginBottom: spacing.md,
    overflow: 'hidden',
  },
  body: {
    padding: spacing.md,
  },
  bodyHeader: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: spacing.sm,
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  title: {
    color: colors.text,
    flex: 1,
    fontSize: 17,
    fontWeight: '700',
    marginRight: spacing.sm,
  },
  statusPill: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  donePill: {
    backgroundColor: colors.doneSoft,
  },
  pendingPill: {
    backgroundColor: colors.pendingSoft,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
  },
  doneText: {
    color: colors.done,
  },
  pendingText: {
    color: colors.pending,
  },
  description: {
    color: colors.textMuted,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: spacing.sm,
  },
  linkText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '600',
  },
  actionsRow: {
    borderTopColor: colors.border,
    borderTopWidth: 1,
    flexDirection: 'row',
    gap: spacing.sm,
    padding: spacing.md,
  },
  actionButton: {
    borderRadius: radius.sm,
    flex: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
  },
  primaryAction: {
    backgroundColor: colors.primarySoft,
  },
  deleteAction: {
    backgroundColor: colors.dangerSoft,
  },
  primaryActionText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
  },
  deleteActionText: {
    color: colors.danger,
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
  },
});
