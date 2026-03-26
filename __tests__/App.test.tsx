import {seedTasks} from '../src/data/seedTasks';

describe('seedTasks', () => {
  test('provides two initial tasks for the assignment demo', () => {
    expect(seedTasks).toHaveLength(2);
    expect(seedTasks[0].title).toBe('Prepare coding test repository');
    expect(seedTasks[1].status).toBe('done');
  });
});
