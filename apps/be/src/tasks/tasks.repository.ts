import { Injectable } from '@nestjs/common';
import type { Task, TaskData } from './task.types.js';

// In-memory storage until a database is added. Methods are async so a
// database-backed implementation can replace this class without changes
// in TasksService.
@Injectable()
export class TasksRepository {
  private readonly tasks = new Map<number, Task>();
  // Ids are sequential and start at 1; deleted ids are never reused.
  private nextId = 1;

  constructor() {
    const seed: TaskData[] = [
      { title: 'Read the NestJS docs', isDone: true },
      { title: 'Build the tasks API', isDone: false },
      { title: 'Add a database', isDone: false },
    ];
    for (const data of seed) {
      const id = this.nextId++;
      this.tasks.set(id, { id, ...data });
    }
  }

  async findAll(): Promise<Task[]> {
    return [...this.tasks.values()].map((task) => ({ ...task }));
  }

  async findById(id: number): Promise<Task | null> {
    const task = this.tasks.get(id);
    return task ? { ...task } : null;
  }

  async create(data: TaskData): Promise<Task> {
    const task: Task = { id: this.nextId++, ...data };
    this.tasks.set(task.id, task);
    return { ...task };
  }

  // Returns null when there is no task with this id.
  async update(id: number, patch: Partial<TaskData>): Promise<Task | null> {
    const task = this.tasks.get(id);
    if (!task) {
      return null;
    }
    const updated: Task = { ...task, ...patch, id };
    this.tasks.set(id, updated);
    return { ...updated };
  }

  async delete(id: number): Promise<boolean> {
    return this.tasks.delete(id);
  }
}
