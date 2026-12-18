import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import type { Task, TaskData } from './task.types.js';

// In-memory storage until a database is added. Methods are async so a
// database-backed implementation can replace this class without changes
// in TasksService.
@Injectable()
export class TasksRepository {
  private readonly tasks = new Map<string, Task>();

  constructor() {
    const seed: TaskData[] = [
      { title: 'Read the NestJS docs', isDone: true },
      { title: 'Build the tasks API', isDone: false },
      { title: 'Add a database', isDone: false },
    ];
    for (const data of seed) {
      const id = randomUUID();
      this.tasks.set(id, { id, ...data });
    }
  }

  async findAll(): Promise<Task[]> {
    return [...this.tasks.values()].map((task) => ({ ...task }));
  }

  async findById(id: string): Promise<Task | null> {
    const task = this.tasks.get(id);
    return task ? { ...task } : null;
  }

  async create(data: TaskData): Promise<Task> {
    const task: Task = { id: randomUUID(), ...data };
    this.tasks.set(task.id, task);
    return { ...task };
  }

  // Returns null when there is no task with this id.
  async update(id: string, patch: Partial<TaskData>): Promise<Task | null> {
    const task = this.tasks.get(id);
    if (!task) {
      return null;
    }
    const updated: Task = { ...task, ...patch, id };
    this.tasks.set(id, updated);
    return { ...updated };
  }

  async delete(id: string): Promise<boolean> {
    return this.tasks.delete(id);
  }
}
