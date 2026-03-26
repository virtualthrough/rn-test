import React from 'react';
import {render} from '@testing-library/react-native';

import {TasksProvider} from '../../context/TasksContext';
import {TaskListScreen} from '../TaskListScreen';

describe('TaskListScreen', () => {
  test('renders the task list header and seeded tasks', () => {
    const navigation = {
      navigate: jest.fn(),
    } as any;
    const route = {
      key: 'TaskList-1',
      name: 'TaskList',
    } as any;

    const {getByText} = render(
      <TasksProvider>
        <TaskListScreen navigation={navigation} route={route} />
      </TasksProvider>,
    );

    expect(getByText('Task List')).toBeTruthy();
    expect(getByText('Prepare coding test repository')).toBeTruthy();
    expect(getByText('Review README before submission')).toBeTruthy();
  });
});
