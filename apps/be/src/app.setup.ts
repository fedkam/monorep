import { INestApplication, ValidationPipe } from '@nestjs/common';

// App-wide setup shared by main.ts and the e2e tests: a testing app doesn't
// run main.ts, so anything configured only there would be missing in tests.
export function configureApp(app: INestApplication): void {
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
}
