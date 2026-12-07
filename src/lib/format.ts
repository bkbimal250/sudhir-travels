export function formatDuration(days: number, nights: number, isFlexible = false): string {
  if (isFlexible || days === 0) {
    return 'Flexible Duration (On Request)';
  }
  return `${days} Days / ${nights} Nights`;
}

export function formatPhoneDisplay(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return raw;
}
