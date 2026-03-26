import {createTask, tasksReducer} from '../tasksReducer';
import {Task} from '../../types/task';

describe('tasksReducer', () => {
  test('createTask builds a new not_done task from title and description', () => {
    const task = createTask({
      title: '  Buy milk  ',
      description: '  2 liters  ',
    });

    expect(task.id).toEqual(expect.any(String));
    expect(task.id.length).toBeGreaterThan(0);
    expect(task.title).toBe('Buy milk');
    expect(task.description).toBe('2 liters');
    expect(task.status).toBe('not_done');
  });

  test('adds a new task to the beginning of the list', () => {
    const existingTask: Task = {
      id: '1',
      title: 'Existing task',
      description: 'Already here',
      status: 'not_done',
    };
    const newTask: Task = {
      id: '2',
      title: 'New task',
      description: 'Fresh item',
      status: 'done',
    };

    const nextState = tasksReducer([existingTask], {
      type: 'add',
      payload: newTask,
    });

    expect(nextState).toEqual([newTask, existingTask]);
  });

  test('toggles a task status by id', () => {
    const task: Task = {
      id: '1',
      title: 'Toggle me',
      description: '',
      status: 'not_done',
    };

    const nextState = tasksReducer([task], {
      type: 'toggle',
      payload: {id: '1'},
    });

    expect(nextState[0].status).toBe('done');
  });

  test('removes a task by id', () => {
    const firstTask: Task = {
      id: '1',
      title: 'First',
      description: '',
      status: 'not_done',
    };
    const secondTask: Task = {
      id: '2',
      title: 'Second',
      description: '',
      status: 'done',
    };

    const nextState = tasksReducer([firstTask, secondTask], {
      type: 'remove',
      payload: {id: '1'},
    });

    expect(nextState).toEqual([secondTask]);
  });
});
