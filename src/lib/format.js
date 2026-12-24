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

// Late at night there is nothing left to book today, so start with tomorrow
export const firstBookableDate = () =>
  hourNowInDhaka() >= 22 ? addDays(todayInDhaka(), 1) : todayInDhaka();

// Dates in the URL can be anything: '2026-13-45', a past day, or missing
export function isBookableDate(date) {
  const parsed = new Date(`${date}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(date) && date >= todayInDhaka();
}

// Has the hour of this booking already begun? (6 PM in Dhaka is 12:00 in UTC)
export const hasStarted = ({ date, hour }) =>
  Date.now() >= Date.parse(`${date}T00:00:00+06:00`) + hour * 60 * 60 * 1000;

export const PARTS_OF_DAY = {
  morning: { label: 'Morning', from: 0, to: 12 },
  afternoon: { label: 'Afternoon', from: 12, to: 17 },
  evening: { label: 'Evening', from: 17, to: 24 },
};
