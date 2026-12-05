export function formatBDT(amount: number, locale: 'bn' | 'en' = 'en'): string {
  const formatted = new Intl.NumberFormat(locale === 'bn' ? 'bn-BD' : 'en-BD', {
    maximumFractionDigits: 0,
  }).format(amount);
  return `৳${formatted}`;
}