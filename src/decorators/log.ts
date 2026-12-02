export function Log(prefix: string): ClassDecorator {
  return (target) => {
    console.log(`[Log] ${prefix} registrado -> ${target.name}`);
  };
}

export function Measure(
  target: object,
  propertyKey: string,
  descriptor: PropertyDescriptor,
): void {
  const original = descriptor.value as (...args: unknown[]) => unknown;

  descriptor.value = function (this: unknown, ...args: unknown[]) {
    const startedAt = performance.now();
    const result = original.apply(this, args);
    const elapsed = (performance.now() - startedAt).toFixed(2);
    console.log(`[Measure] ${propertyKey} tardó ${elapsed}ms`);
    return result;
  };
}

export function Required(target: object, propertyKey: string): void {
  Object.defineProperty(target, `required:${propertyKey}`, {
    value: true,
    enumerable: false,
  });
}