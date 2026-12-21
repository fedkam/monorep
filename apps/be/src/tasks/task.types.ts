export interface Task {
  id: number;
  title: string;
  isDone: boolean;
}

export type TaskData = Omit<Task, 'id'>;
