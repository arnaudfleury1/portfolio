import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function filterByCategory<T extends { category: string }>(
  items: T[],
  filter: string,
) {
  return filter === 'Tous'
    ? items
    : items.filter((item) => item.category === filter);
}

export function formatIndex(index: number) {
  return String(index + 1).padStart(2, '0');
}

export function buildMailto(
  recipient: string,
  values: { name: string; email: string; message: string },
) {
  const subject = `Projet portfolio — ${values.name.trim()}`;
  const body = [
    `Nom : ${values.name.trim()}`,
    `E-mail : ${values.email.trim()}`,
    '',
    values.message.trim(),
  ].join('\n');

  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
