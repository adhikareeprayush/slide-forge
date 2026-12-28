import type { ZodError } from 'zod';

export function formatZodError(error: ZodError): string {
  const flat = error.flatten();
  const parts = [
    ...flat.formErrors,
    ...Object.values(flat.fieldErrors).flatMap((msgs) => msgs ?? []),
  ];
  return parts.join('; ') || 'Invalid request';
}
