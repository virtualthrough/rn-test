import React, {createContext, ReactNode, useContext, useMemo, useReducer} from 'react';

import {seedTasks} from '../data/seedTasks';
import {createTask, tasksReducer} from './tasksReducer';
import {Task, TaskDraft} from '../types/task';

type TasksContextValue = {
  tasks: Task[];
  addTask: (draft: TaskDraft) => void;
  toggleTask: (taskId: string) => void;
  removeTask: (taskId: string) => void;
  getTaskById: (taskId: string) => Task | undefined;
};

const TasksContext = createContext<TasksContextValue | undefined>(undefined);

type TasksProviderProps = {
  children: ReactNode;
};

export function TasksProvider({children}: TasksProviderProps) {
  const [tasks, dispatch] = useReducer(tasksReducer, seedTasks);

  const value = useMemo<TasksContextValue>(
    () => ({
      tasks,
      addTask: draft => {
        dispatch({type: 'add', payload: createTask(draft)});
      },
      toggleTask: taskId => {
        dispatch({type: 'toggle', payload: {id: taskId}});
      },
      removeTask: taskId => {
        dispatch({type: 'remove', payload: {id: taskId}});
      },
      getTaskById: taskId => tasks.find(task => task.id === taskId),
    }),
    [tasks],
  );

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

export function useTasks() {
  const context = useContext(TasksContext);

  if (!context) {
    throw new Error('useTasks must be used within a TasksProvider');
  }

  return context;
}
