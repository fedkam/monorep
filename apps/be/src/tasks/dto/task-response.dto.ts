import type { Task } from '../task.types.js';

export class TaskResponseDto {
  id: number;
  title: string;
  isDone: boolean;
}

// The only place a stored task becomes a response.
export function toTaskResponse(task: Task): TaskResponseDto {
  return { id: task.id, title: task.title, isDone: task.isDone };
}
