'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { hourLabel, slotLabel, todayInDhaka } from '@/lib/format';
import { ErrorBox, Loading } from './States';

// Pick a date, then one free hour. The parent keeps the chosen values.
export default function SlotPicker({ turfId, date, hour, onDateChange, onHourChange }) {
  const { data, isPending, error, refetch } = useQuery({
    queryKey: ['availability', turfId, date],
    queryFn: () => api(`/turfs/${turfId}/availability?date=${date}`),
    enabled: Boolean(date),
    staleTime: 0, // slots change fast, always ask again
  });

  return (
    <div>
      <label className="block max-w-xs">
        <span className="mb-1 block font-medium">Date</span>
        <input
          type="date" required className="field" value={date} min={todayInDhaka()}
          onChange={(event) => {
            onDateChange(event.target.value);
            onHourChange(null);
          }}
        />
      </label>
      {!date && <p className="mt-4 text-muted">Choose a date to see the free hours.</p>}
      {date && isPending && <Loading label="Loading slots" />}
      {date && error && <div className="mt-4"><ErrorBox error={error} onRetry={refetch} /></div>}
      {date && data && (
        <>
          <div role="group" aria-label="Start time" className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4">
            {data.slots.map((slot) => (
              <button
                key={slot.hour} type="button" disabled={!slot.available}
                aria-pressed={hour === slot.hour} aria-label={slotLabel(slot.hour)}
                onClick={() => onHourChange(slot.hour)}
                className="min-h-12 rounded-md border border-line bg-white font-display text-xl font-semibold tabular-nums transition-colors hover:border-pitch disabled:border-transparent disabled:bg-line/50 disabled:font-normal disabled:text-muted disabled:line-through aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-flood"
              >
                {hourLabel(slot.hour)}
              </button>
            ))}
          </div>
          <p className="mt-3 text-sm text-muted">Each slot is one hour. Crossed-out hours are taken or already past.</p>
        </>
      )}
    </div>
  );
}
