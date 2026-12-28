/** Turn API / thrown values into a user-readable string. */
export function formatError(value: unknown): string {
  if (typeof value === 'string' && value.trim()) return value;
  if (value instanceof Error) return value.message || 'Something went wrong';
  if (!value || typeof value !== 'object') return 'Something went wrong';

  if ('message' in value) {
    const msg = (value as { message: unknown }).message;
    if (typeof msg === 'string' && msg.trim()) return msg;
    if (msg !== undefined) return formatError(msg);
  }

  if ('error' in value) {
    return formatError((value as { error: unknown }).error);
  }

  // Zod flatten shape from API validation
  if ('formErrors' in value || 'fieldErrors' in value) {
    const flat = value as { formErrors?: string[]; fieldErrors?: Record<string, string[]> };
    const parts = [
      ...(flat.formErrors ?? []),
      ...Object.values(flat.fieldErrors ?? {}).flatMap((msgs) => msgs ?? []),
    ];
    if (parts.length) return parts.join('; ');
  }

  return 'Something went wrong';
}

export function isNetworkError(value: unknown): boolean {
  if (value instanceof TypeError && /fetch|network/i.test(value.message)) return true;
  const msg = formatError(value).toLowerCase();
  return msg.includes('failed to fetch') || msg.includes('network');
}
