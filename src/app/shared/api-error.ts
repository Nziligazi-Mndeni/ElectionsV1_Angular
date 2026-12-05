export function apiErrorMessage(error: unknown): string {
  if (typeof error === 'object' && error !== null && 'error' in error) {
    const payload = (error as { error?: { message?: string } }).error;
    if (payload?.message) {
      return payload.message;
    }
  }
  return 'The request could not be completed. Please try again.';
}
