import {Task, TaskDraft} from '../types/task';

export type TaskAction =
  | {type: 'add'; payload: Task}
  | {type: 'toggle'; payload: {id: string}}
  | {type: 'remove'; payload: {id: string}};

export function createTask(draft: TaskDraft): Task {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    title: draft.title.trim(),
    description: draft.description.trim(),
    status: 'not_done',
  };
}

export function tasksReducer(tasks: Task[], action: TaskAction): Task[] {
  switch (action.type) {
    case 'add':
      return [action.payload, ...tasks];
    case 'toggle':
      return tasks.map(task =>
        task.id === action.payload.id
          ? {
              ...task,
              status: task.status === 'done' ? 'not_done' : 'done',
            }
          : task,
      );
    case 'remove':
      return tasks.filter(task => task.id !== action.payload.id);
    default:
      return tasks;
  }
}
