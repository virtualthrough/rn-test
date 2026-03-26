import React, {useState} from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import {colors, radius, spacing} from '../theme';

type TaskComposerProps = {
  onSubmit: (title: string, description: string) => void;
  onCancel: () => void;
};

export function TaskComposer({onSubmit, onCancel}: TaskComposerProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = () => {
    if (!title.trim()) {
      setError('Title is required.');
      return;
    }

    onSubmit(title, description);
    setTitle('');
    setDescription('');
    setError('');
  };

  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Create a task</Text>
      <TextInput
        value={title}
        onChangeText={text => {
          setTitle(text);
          if (error) {
            setError('');
          }
        }}
        placeholder="Task title"
        placeholderTextColor={colors.textMuted}
        style={styles.input}
      />
      <TextInput
        value={description}
        onChangeText={setDescription}
        placeholder="Description (optional)"
        placeholderTextColor={colors.textMuted}
        style={[styles.input, styles.textArea]}
        multiline
        numberOfLines={4}
        textAlignVertical="top"
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <View style={styles.actionsRow}>
        <Pressable onPress={onCancel} style={[styles.button, styles.secondaryButton]}>
          <Text style={[styles.buttonText, styles.secondaryButtonText]}>Cancel</Text>
        </Pressable>
        <Pressable onPress={handleSubmit} style={[styles.button, styles.primaryButton]}>
          <Text style={styles.buttonText}>Add task</Text>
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
    marginTop: spacing.md,
    padding: spacing.md,
  },
  heading: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: spacing.md,
  },
  input: {
    backgroundColor: colors.cardMuted,
    borderColor: colors.border,
    borderRadius: radius.sm,
    borderWidth: 1,
    color: colors.text,
    fontSize: 15,
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
  },
  textArea: {
    minHeight: 92,
  },
  error: {
    color: colors.danger,
    fontSize: 13,
    marginBottom: spacing.sm,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    justifyContent: 'flex-end',
  },
  button: {
    borderRadius: radius.sm,
    minWidth: 104,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
  },
  primaryButton: {
    backgroundColor: colors.primary,
  },
  secondaryButton: {
    backgroundColor: colors.cardMuted,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
  secondaryButtonText: {
    color: colors.text,
  },
});
