export const SPORTS = ['Football', 'Cricket', 'Badminton'];

export const money = (amount) => `৳${amount.toLocaleString('en-US')}`;

// 18 -> "6 PM"
export function hourLabel(hour) {
  const h = hour % 24;
  return `${h % 12 || 12} ${h < 12 ? 'AM' : 'PM'}`;
}
export const slotLabel = (hour) => `${hourLabel(hour)} – ${hourLabel(hour + 1)}`;

// '2026-01-31' -> "Sat, 31 Jan 2026"
export const dateLabel = (date) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', {
    weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
  });

// Today's date in Bangladesh, wherever the visitor is
export const todayInDhaka = () =>
  new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString().slice(0, 10);

// Only paths inside our own site. "//evil.com" would leave it.
export const safePath = (path) =>
  path && /^\/(?![/\\])/.test(path) ? path : '/dashboard';

// ('2026-01-31', 1) -> '2026-02-01'
export function addDays(date, days) {
  const next = new Date(`${date}T00:00:00Z`);
  next.setUTCDate(next.getUTCDate() + days);
  return next.toISOString().slice(0, 10);
}

// The hour on the clock in Bangladesh right now: 0 to 23
export const hourNowInDhaka = () => new Date(Date.now() + 6 * 60 * 60 * 1000).getUTCHours();
