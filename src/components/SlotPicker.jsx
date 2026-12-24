'use client';

import { useQuery } from '@tanstack/react-query';
import { PARTS_OF_DAY, addDays, hourLabel, slotLabel, todayInDhaka } from '@/lib/format';
import { slotsQuery } from '@/lib/slots';
import { ErrorBox, Loading } from './States';

// '2026-01-31' -> ['Sat', 31]
function dayParts(date) {
  const day = new Date(`${date}T00:00:00Z`);
  return [day.toLocaleDateString('en-GB', { weekday: 'short', timeZone: 'UTC' }), day.getUTCDate()];
}

function slotStyle(slot, isChosen) {
  if (!slot.available) return 'slot-taken';
  return isChosen ? 'slot-chosen' : 'slot-free';
}

// Pick a date, then one free hour. The parent keeps the chosen values.
export default function SlotPicker({ turfId, date, hour, onDateChange, onHourChange }) {
  const { data: slots, isPending, error, refetch } = useQuery({ ...slotsQuery(turfId, date), enabled: Boolean(date) });
  const today = todayInDhaka();
  const week = [0, 1, 2, 3, 4, 5, 6].map((days) => addDays(today, days));

  function chooseDate(newDate) {
    onDateChange(newDate);
    onHourChange(null);
  }

  return (
    <div>
      <div role="group" aria-label="Date" className="grid grid-cols-7 gap-1.5 sm:gap-2">
        {week.map((value) => {
          const [weekday, day] = dayParts(value);
          return (
            <button
              key={value} type="button" aria-pressed={date === value} onClick={() => chooseDate(value)}
              className={`slot flex-col py-2 leading-tight ${date === value ? 'slot-chosen' : 'slot-free'}`}
            >
              <span className="text-sm font-normal">{value === today ? 'Today' : weekday}</span>
              <span className="text-lg font-semibold">{day}</span>
            </button>
          );
        })}
      </div>
      <label className="mt-3 flex items-center gap-3 text-muted">
        <span className="shrink-0">Another date</span>
        <input
          type="date" required className="field max-w-44 text-ink" value={date} min={today}
          onChange={(event) => chooseDate(event.target.value)}
        />
      </label>

      <div className="mt-6 min-h-72 space-y-5">
        {!date && <p className="text-muted">Choose a date to see the free hours.</p>}
        {date && isPending && <Loading label="Loading hours" />}
        {date && error && <ErrorBox error={error} onRetry={refetch} />}
        {date && slots && Object.values(PARTS_OF_DAY).map(({ label, from, to }) => {
          const hours = slots.filter((slot) => slot.hour >= from && slot.hour < to);
          if (hours.length === 0) return null;
          return (
            <div key={label} role="group" aria-label={label}>
              <p className="mb-2 font-semibold">{label}</p>
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 xl:grid-cols-8">
                {hours.map((slot) => (
                  <button
                    key={slot.hour} type="button" disabled={!slot.available}
                    aria-pressed={slot.available && hour === slot.hour} aria-label={slotLabel(slot.hour)}
                    onClick={() => onHourChange(slot.hour)}
                    className={`slot ${slotStyle(slot, hour === slot.hour)}`}
                  >
                    {hourLabel(slot.hour)}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
