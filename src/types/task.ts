export type TaskStatus = 'done' | 'not_done';

export type Task = {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
};

export type TaskDraft = {
  title: string;
  description: string;
};
