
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

    if (!normalized) {
      setError('Введите название задачи');
      return;
    }

    const newTask: Task = {
      id: Date.now().toString(),
      title: normalized,
      done: false,
    };

    setTasks((previous) => [newTask, ...previous]);

    setTitle('');
    setError('');
  }

  // Переключение статуса задачи
  function toggleTask(id: string) {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === id
          ? { ...task, done: !task.done }
          : task
      )
    );
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>

        <Text style={styles.heading}>
          Учебные задачи
        </Text>

        {/* Форма добавления задачи */}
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

        {/* Список задач */}
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}

          ListEmptyComponent={
            <Text style={styles.empty}>
              Список пуст. Добавьте задачу.
            </Text>
          }

          renderItem={({ item }) => (
            <Pressable
              accessibilityRole="checkbox"
              accessibilityLabel={item.title}
              accessibilityState={{ checked: item.done }}
              onPress={() => toggleTask(item.id)}
              style={styles.card}
            >
              <View style={styles.cardText}>
                <Text style={styles.taskTitle}>
                  {item.title}
                </Text>

                <Text style={styles.status}>
                  {item.done ? 'Выполнено' : 'В работе'}
                </Text>
              </View>

              <Text style={styles.mark}>
                {item.done ? '✓' : '○'}
              </Text>
            </Pressable>
          )}
        />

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
