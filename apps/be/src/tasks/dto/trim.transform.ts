import { Transform } from 'class-transformer';

// Trims strings before validation runs; other values pass through so the
// validators reject them with their own messages.
export function Trim(): PropertyDecorator {
  return Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  );
}
