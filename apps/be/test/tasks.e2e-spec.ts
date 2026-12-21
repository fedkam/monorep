import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';
import { configureApp } from './../src/app.setup.js';

const MISSING_ID = 999;

describe('TasksController (e2e)', () => {
  let app: INestApplication<App>;

  // A new app per test: each test starts from the seeded in-memory tasks.
  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    configureApp(app);
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  async function firstTaskId(): Promise<number> {
    const res = await request(app.getHttpServer()).get('/tasks').expect(200);
    return (res.body as { id: number }[])[0].id;
  }

  it('GET /tasks lists the tasks', async () => {
    const res = await request(app.getHttpServer()).get('/tasks').expect(200);

    expect(res.body).toHaveLength(3);
    expect(res.body[0]).toEqual({
      id: expect.any(Number),
      title: expect.any(String),
      isDone: expect.any(Boolean),
    });
  });

  it('GET /tasks gives the seeded tasks ids 1, 2, 3', async () => {
    const res = await request(app.getHttpServer()).get('/tasks').expect(200);

    expect((res.body as { id: number }[]).map((t) => t.id)).toEqual([1, 2, 3]);
  });

  it('GET /tasks/:id returns the task', async () => {
    const id = await firstTaskId();

    const res = await request(app.getHttpServer())
      .get(`/tasks/${id}`)
      .expect(200);

    expect(res.body.id).toBe(id);
  });

  it('GET /tasks/:id returns 404 for a missing task', () => {
    return request(app.getHttpServer()).get(`/tasks/${MISSING_ID}`).expect(404);
  });

  it('GET /tasks/:id returns 400 for a non-numeric id', () => {
    return request(app.getHttpServer()).get('/tasks/abc').expect(400);
  });

  it('POST /tasks creates a task that is not done', async () => {
    const res = await request(app.getHttpServer())
      .post('/tasks')
      .send({ title: 'Ship it' })
      .expect(201);

    expect(res.body).toEqual({
      id: 4,
      title: 'Ship it',
      isDone: false,
    });
  });

  it('POST /tasks does not reuse the id of a deleted task', async () => {
    await request(app.getHttpServer()).delete('/tasks/3').expect(204);

    const res = await request(app.getHttpServer())
      .post('/tasks')
      .send({ title: 'Next' })
      .expect(201);

    expect(res.body.id).toBe(4);
  });

  it('POST /tasks returns 400 for a null title', () => {
    return request(app.getHttpServer())
      .post('/tasks')
      .send({ title: null })
      .expect(400);
  });

  it('PATCH /tasks/:id updates the task', async () => {
    const id = await firstTaskId();

    const res = await request(app.getHttpServer())
      .patch(`/tasks/${id}`)
      .send({ title: 'Renamed' })
      .expect(200);

    expect(res.body).toMatchObject({ id, title: 'Renamed' });
  });

  it('PATCH /tasks/:id returns 404 for a missing task', () => {
    return request(app.getHttpServer())
      .patch(`/tasks/${MISSING_ID}`)
      .send({ isDone: true })
      .expect(404);
  });

  it('DELETE /tasks/:id deletes the task', async () => {
    const id = await firstTaskId();

    const res = await request(app.getHttpServer())
      .delete(`/tasks/${id}`)
      .expect(204);

    expect(res.text).toBe('');
    await request(app.getHttpServer()).get(`/tasks/${id}`).expect(404);
  });

  it('DELETE /tasks/:id returns 404 for a missing task', () => {
    return request(app.getHttpServer())
      .delete(`/tasks/${MISSING_ID}`)
      .expect(404);
  });
});
