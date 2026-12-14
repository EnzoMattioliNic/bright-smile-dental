import type { Business, Day } from '../data/business';

const DAY_ORDER: Day[] = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

export const DAY_NAMES: Record<Day, string> = {
  Mo: 'Monday',
  Tu: 'Tuesday',
  We: 'Wednesday',
  Th: 'Thursday',
  Fr: 'Friday',
  Sa: 'Saturday',
  Su: 'Sunday',
};

/** '07:30' → '7:30 AM', '17:00' → '5:00 PM', '00:30' → '12:30 AM' */
export function to12Hour(time: string): string {
  const [h, m] = time.split(':').map(Number);
  const suffix = h < 12 ? 'AM' : 'PM';
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, '0')} ${suffix}`;
}

function dayLabel(days: Day[]): string {
  const sorted = [...days].sort((a, b) => DAY_ORDER.indexOf(a) - DAY_ORDER.indexOf(b));
  const consecutive = sorted.every(
    (d, i) => i === 0 || DAY_ORDER.indexOf(d) === DAY_ORDER.indexOf(sorted[i - 1]) + 1,
  );
  if (sorted.length > 2 && consecutive) {
    return `${DAY_NAMES[sorted[0]]} – ${DAY_NAMES[sorted[sorted.length - 1]]}`;
  }
  return sorted.map((d) => DAY_NAMES[d]).join(', ');
}

export function formatHours(hours: Business['hours']): { label: string; time: string }[] {
  return hours.map((h) => ({
    label: dayLabel(h.days),
    time: `${to12Hour(h.opens)} – ${to12Hour(h.closes)}`,
  }));
}

export function yearsInPractice(foundingYear: number, now: Date = new Date()): number {
  return now.getFullYear() - foundingYear;
}
