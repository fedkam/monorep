import { registerDecorator, ValidationArguments } from 'class-validator';

// class-validator has no class-level rules, so this one sits on a marker
// property that clients never send. It fails when none of `fields` is present
// in the body, and when the marker itself is sent.
export function AtLeastOneOf(
  fields: string[],
  message: string,
): PropertyDecorator {
  return (target, propertyName) => {
    registerDecorator({
      name: 'atLeastOneOf',
      target: target.constructor,
      propertyName: propertyName as string,
      constraints: [fields],
      options: {
        message: (args: ValidationArguments) =>
          args.value === undefined
            ? message
            : `property ${args.property} should not exist`,
      },
      validator: {
        validate(value: unknown, args: ValidationArguments) {
          const object = args.object as Record<string, unknown>;
          return (
            value === undefined &&
            fields.some((field) => object[field] !== undefined)
          );
        },
      },
    });
  };
}
