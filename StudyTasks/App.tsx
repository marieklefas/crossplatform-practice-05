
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

// Тип данных одной задачи
type Task = {
  id: string;
  title: string;
  done: boolean;
};

// Две начальные задачи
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

  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <Text>Учебные задачи</Text>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
