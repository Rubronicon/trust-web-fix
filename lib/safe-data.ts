export async function safeLoad<T>(
  label: string,
  loader: () => Promise<T>,
  fallback: T
): Promise<T> {
  try {
    return await loader();
  } catch (error) {
    console.error(`${label} failed:`, error);
    return fallback;
  }
}
