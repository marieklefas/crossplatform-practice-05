
import React, { useState } from 'react';

import {
  Button,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

// Тип данных задачи
type Task = {
  id: string;
  title: string;
  done: boolean;
};

// Начальные задачи
const initialTasks: Task[] = [
  {
    id: '1',
    title: 'Изучить компоненты',
    done: false,
  },
  {
    id: '2',
    title: 'Настроить проект',
    done: true,
  },
];

export default function App() {
  // Состояния приложения
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  // Добавление новой задачи
  function addTask() {
    const normalized = title.trim();

    // Проверка пустого ввода
    if (!normalized) {
      setError('Введите название задачи');
      return;
    }

    // Создание новой задачи
    const newTask: Task = {
      id: Date.now().toString(),
      title: normalized,
      done: false,
    };

    // Добавление в начало списка
    setTasks((previous) => [newTask, ...previous]);

    // Очистка поля и ошибки
    setTitle('');
    setError('');
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text style={styles.heading}>Учебные задачи</Text>

        <View style={styles.form}>
          <TextInput
            accessibilityLabel="Название новой задачи"
            value={title}
            onChangeText={(value) => {
              setTitle(value);
              if (error) setError('');
            }}
            onSubmitEditing={addTask}
            returnKeyType="done"
            placeholder="Например, подготовить отчёт"
            style={styles.input}
          />

          {error ? (
            <Text
              accessibilityRole="alert"
              accessibilityLiveRegion="polite"
              style={styles.error}
            >
              {error}
            </Text>
          ) : null}

          <Button
            title="Добавить задачу"
            onPress={addTask}
          />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

// Временное оформление
const styles = StyleSheet.create({
  container: { flex: 1 },
  heading: { fontSize: 26, margin: 16 },
  form: { gap: 10, padding: 16 },
  input: { borderWidth: 1, padding: 12 },
  error: { color: '#A33A32' },
  list: { gap: 10, padding: 16 },
  empty: { textAlign: 'center' },
  card: { padding: 16, backgroundColor: '#EDF3F4' },
  cardText: { flex: 1 },
  taskTitle: { fontSize: 17 },
  status: { marginTop: 6 },
  mark: { fontSize: 24 },
});
