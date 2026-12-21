import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { TaskResponseDto, toTaskResponse } from './dto/task-response.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import type { TaskData } from './task.types.js';
import { TasksRepository } from './tasks.repository.js';

@Injectable()
export class TasksService {
  constructor(private readonly tasksRepository: TasksRepository) {}

  async findAll(): Promise<TaskResponseDto[]> {
    const tasks = await this.tasksRepository.findAll();
    return tasks.map(toTaskResponse);
  }

  async findOne(id: number): Promise<TaskResponseDto> {
    const task = await this.tasksRepository.findById(id);
    if (!task) {
      throw this.notFound(id);
    }
    return toTaskResponse(task);
  }

  async create(dto: CreateTaskDto): Promise<TaskResponseDto> {
    const task = await this.tasksRepository.create({
      title: dto.title,
      isDone: dto.isDone ?? false,
    });
    return toTaskResponse(task);
  }

  // Updates in one repository call, without reading the task first.
  async update(id: number, dto: UpdateTaskDto): Promise<TaskResponseDto> {
    const patch: Partial<TaskData> = {};
    if (dto.title !== undefined) {
      patch.title = dto.title;
    }
    if (dto.isDone !== undefined) {
      patch.isDone = dto.isDone;
    }
    const task = await this.tasksRepository.update(id, patch);
    if (!task) {
      throw this.notFound(id);
    }
    return toTaskResponse(task);
  }

  async remove(id: number): Promise<void> {
    const deleted = await this.tasksRepository.delete(id);
    if (!deleted) {
      throw this.notFound(id);
    }
  }

  private notFound(id: number): NotFoundException {
    return new NotFoundException(`Task ${id} not found`);
  }
}
