export function findById<T extends { id: string }>(
  items: T[],
  id: string | undefined | null,
): T | undefined {
  if (!id) return undefined;
  return items.find((item) => item.id === id);
}
