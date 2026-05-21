import React, { useState } from 'react';
import * as Device from 'expo-device';
import { Platform, StyleSheet, View, Text, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

function getDevMenuHint() {
  if (Platform.OS === 'web') {
    return <ThemedText type="small">use browser devtools</ThemedText>;
  }
  if (Device.isDevice) {
    return (
      <ThemedText type="small">
        shake device or press <ThemedText type="code">m</ThemedText> in terminal
      </ThemedText>
    );
  }
  const shortcut = Platform.OS === 'android' ? 'cmd+m (or ctrl+m)' : 'cmd+d';
  return (
    <ThemedText type="small">
      press <ThemedText type="code">{shortcut}</ThemedText>
    </ThemedText>
  );
}

const HabitCard = ({ habit, isCompleted, onToggleComplete }) => {
  return (
    <ThemedView style={styles.habitCard} lightColor="#2c3e50" darkColor="#ecf0f1">
      <TouchableOpacity onPress={onToggleComplete}>
        <Text style={[styles.habitText, isCompleted && styles.completedText]}>
          {habit}
        </Text>
      </TouchableOpacity>
    </ThemedView>
  );
};

export default function HomeScreen() {
  const [habits, setHabits] = useState([]);
  const [newHabit, setNewHabit] = useState('');

  const addHabit = () => {
    if (newHabit.trim()) {
      setHabits([...habits, { habit: newHabit, completed: false }]);
      setNewHabit('');
    }
  };

  const toggleComplete = (index) => {
    const updatedHabits = habits.map((habit, i) =>
      i === index ? { ...habit, completed: !habit.completed } : habit
    );
    setHabits(updatedHabits);
  };

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedText type="title" style={styles.title}>
          Habit Tracker
        </ThemedText>

        <TextInput
          style={styles.input}
          placeholder="Add a new habit"
          value={newHabit}
          onChangeText={setNewHabit}
          onSubmitEditing={addHabit}
        />

        {habits.map((habit, index) => (
          <HabitCard
            key={index}
            habit={habit.habit}
            isCompleted={habit.completed}
            onToggleComplete={() => toggleComplete(index)}
          />
        ))}

        <HintRow title="Dev tools" hint={getDevMenuHint()} />

        {Platform.OS === 'web' && <WebBadge />}
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'column',
    backgroundColor: '#2c3e50',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  title: {
    textAlign: 'center',
    color: '#ecf0f1',
    fontSize: 24,
    fontWeight: 'bold',
  },
  input: {
    width: '80%',
    padding: Spacing.four,
    borderWidth: 1,
    borderColor: '#ecf0f1',
    borderRadius: Spacing.four,
    color: '#ecf0f1',
    backgroundColor: '#34495e',
  },
  habitCard: {
    width: '80%',
    padding: Spacing.four,
    marginVertical: Spacing.two,
    borderRadius: Spacing.four,
    alignItems: 'center',
    justifyContent: 'center',
  },
  habitText: {
    color: '#ecf0f1',
    fontSize: 16,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#bdc3c7',
  },
});
