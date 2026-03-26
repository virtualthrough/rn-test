import {Task} from '../types/task';

export const seedTasks: Task[] = [
  {
    id: 'seed-1',
    title: 'Prepare coding test repository',
    description: 'Create the React Native project and check the initial folder structure.',
    status: 'not_done',
  },
  {
    id: 'seed-2',
    title: 'Review README before submission',
    description: 'Confirm iOS and Android run steps are clearly documented.',
    status: 'done',
  },
];
