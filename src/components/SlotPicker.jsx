'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { addDays, hourLabel, slotLabel, todayInDhaka } from '@/lib/format';
import { ErrorBox, Loading } from './States';

const PARTS_OF_DAY = [
  ['Morning', 0, 12],
  ['Afternoon', 12, 17],
  ['Evening', 17, 24],
];

// '2026-01-31' -> { weekday: 'Sat', day: 31 }
function dayParts(date) {
  const day = new Date(`${date}T00:00:00Z`);
  return { weekday: day.toLocaleDateString('en-GB', { weekday: 'short', timeZone: 'UTC' }), day: day.getUTCDate() };
}

// Pick a date, then one free hour. The parent keeps the chosen values.
export default function SlotPicker({ turfId, date, hour, onDateChange, onHourChange }) {
  const { data, isPending, error, refetch } = useQuery({
    queryKey: ['availability', turfId, date],
    queryFn: () => api(`/turfs/${turfId}/availability?date=${date}`),
    enabled: Boolean(date),
    staleTime: 0, // slots change fast, always ask again
  });

  const today = todayInDhaka();
  const week = [0, 1, 2, 3, 4, 5, 6].map((days) => addDays(today, days));

  function chooseDate(newDate) {
    onDateChange(newDate);
    onHourChange(null);
  }

  return (
    <div>
      <div role="group" aria-label="Date" className="grid grid-cols-7 gap-1">
        {week.map((value) => {
          const { weekday, day } = dayParts(value);
          return (
            <button
              key={value} type="button" aria-pressed={date === value} onClick={() => chooseDate(value)}
              className="flex min-h-14 flex-col items-center justify-center rounded-md border border-line bg-white hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
            >
              <span className="text-sm leading-tight">{value === today ? 'Today' : weekday}</span>
              <span className="narrow text-2xl">{day}</span>
            </button>
          );
        })}
      </div>
      <label className="mt-3 flex items-center gap-3">
        <span className="shrink-0 text-muted">Or another date</span>
        <input
          type="date" required className="field max-w-48" value={date} min={today}
          onChange={(event) => chooseDate(event.target.value)}
        />
      </label>

      {!date && <p className="mt-4 text-muted">Choose a date to see the free hours.</p>}
      {date && isPending && <Loading label="Loading slots" />}
      {date && error && <div className="mt-4"><ErrorBox error={error} onRetry={refetch} /></div>}
      {date && data && (
        <div className="mt-4 rounded-lg bg-ink p-4 text-white">
          {PARTS_OF_DAY.map(([title, from, to]) => {
            const slots = data.slots.filter((slot) => slot.hour >= from && slot.hour < to);
            if (slots.length === 0) return null;
            return (
              <div key={title} role="group" aria-label={title} className="mb-4">
                <p className="mb-1.5 text-white/75">{title}</p>
                <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-6">
                  {slots.map((slot) => (
                    <button
                      key={slot.hour} type="button" disabled={!slot.available}
                      aria-pressed={hour === slot.hour} aria-label={slotLabel(slot.hour)}
                      onClick={() => onHourChange(slot.hour)}
                      className={`slot ${slot.available ? 'slot-free' : 'slot-taken'} aria-pressed:bg-white aria-pressed:ring-4 aria-pressed:ring-lime`}
                    >
                      {hourLabel(slot.hour)}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
          <p className="text-sm text-white/75">Each slot is one hour. Crossed-out hours are taken or already past.</p>
        </div>
      )}
    </div>
  );
}
