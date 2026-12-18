export interface Task {
  id: string;
  title: string;
  isDone: boolean;
}

export type TaskData = Omit<Task, 'id'>;
