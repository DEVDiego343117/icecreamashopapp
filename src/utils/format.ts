export function formatPrice(value: number): string {
  return `$${value.toFixed(2)}`;
}

export function formatDate(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleDateString('es-MX', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatCalories(cal: number): string {
  return `${cal} kcal`;
}
