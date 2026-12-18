import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { TasksRepository } from './tasks.repository.js';
import { TasksService } from './tasks.service.js';

const ID = '3f1c2a8e-6b0d-4c55-9a1e-2f7d8b9c0e11';
const task = { id: ID, title: 'Write tests', isDone: false };

describe('TasksService', () => {
  let service: TasksService;
  const repository = {
    findAll: vi.fn(),
    findById: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
  };

  beforeEach(async () => {
    vi.resetAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TasksService,
        { provide: TasksRepository, useValue: repository },
      ],
    }).compile();

    service = module.get(TasksService);
  });

  it('lists tasks', async () => {
    repository.findAll.mockResolvedValue([task]);

    await expect(service.findAll()).resolves.toEqual([task]);
  });

  it('finds a task by id', async () => {
    repository.findById.mockResolvedValue(task);

    await expect(service.findOne(ID)).resolves.toEqual(task);
    expect(repository.findById).toHaveBeenCalledWith(ID);
  });

  it('throws NotFoundException when the task does not exist', async () => {
    repository.findById.mockResolvedValue(null);

    await expect(service.findOne(ID)).rejects.toBeInstanceOf(NotFoundException);
  });

  it('creates a task that is not done by default', async () => {
    repository.create.mockResolvedValue(task);

    await expect(service.create({ title: 'Write tests' })).resolves.toEqual(
      task,
    );
    expect(repository.create).toHaveBeenCalledWith({
      title: 'Write tests',
      isDone: false,
    });
  });

  it('updates only the title', async () => {
    repository.update.mockResolvedValue({ ...task, title: 'New title' });

    await expect(service.update(ID, { title: 'New title' })).resolves.toEqual({
      ...task,
      title: 'New title',
    });
    expect(repository.update).toHaveBeenCalledWith(ID, { title: 'New title' });
    expect(repository.findById).not.toHaveBeenCalled();
  });

  it('updates only isDone', async () => {
    repository.update.mockResolvedValue({ ...task, isDone: true });

    await service.update(ID, { isDone: true });

    expect(repository.update).toHaveBeenCalledWith(ID, { isDone: true });
    expect(repository.findById).not.toHaveBeenCalled();
  });

  it('throws NotFoundException when updating a missing task', async () => {
    repository.update.mockResolvedValue(null);

    await expect(service.update(ID, { isDone: true })).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });

  it('removes a task', async () => {
    repository.delete.mockResolvedValue(true);

    await expect(service.remove(ID)).resolves.toBeUndefined();
    expect(repository.delete).toHaveBeenCalledWith(ID);
  });

  it('throws NotFoundException when removing a missing task', async () => {
    repository.delete.mockResolvedValue(false);

    await expect(service.remove(ID)).rejects.toBeInstanceOf(NotFoundException);
  });
});
