'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { dateLabel, money, slotLabel, todayInDhaka } from '@/lib/format';
import { useAuth } from '@/hooks/useAuth';
import SlotPicker from './SlotPicker';
import { FormError } from './States';

export default function BookingPanel({ turf }) {
  const { user } = useAuth();
  const router = useRouter();
  const queryClient = useQueryClient();
  // The home page board links here with ?date=...&hour=..., so that hour is already chosen.
  // A wrong value in the URL is harmless: the server checks every booking again.
  const searchParams = useSearchParams();
  const today = todayInDhaka();
  const urlDate = searchParams.get('date');
  const urlHour = Number(searchParams.get('hour'));
  const hasSlotInUrl = /^\d{4}-\d{2}-\d{2}$/.test(urlDate) && urlDate >= today && urlHour >= turf.openHour && urlHour < turf.closeHour;
  const [date, setDate] = useState(hasSlotInUrl ? urlDate : today);
  const [hour, setHour] = useState(hasSlotInUrl ? urlHour : null);

  // After login they come back to this turf with the same hour chosen
  const thisPage = hour === null ? `/turfs/${turf._id}` : `/turfs/${turf._id}?date=${date}&hour=${hour}`;

  const book = useMutation({
    mutationFn: () => api('/bookings', { method: 'POST', body: { turfId: turf._id, date, hour } }),
    onSuccess: async ({ booking }) => {
      try {
        const { url } = await api('/payments/checkout', { method: 'POST', body: { bookingId: booking._id } });
        window.location.assign(url);
      } catch {
        // The slot is held, only the payment page failed: they can pay from "My bookings"
        queryClient.invalidateQueries({ queryKey: ['bookings'] });
        router.push('/dashboard/bookings');
      }
    },
    onError: () => {
      setHour(null);
      queryClient.invalidateQueries({ queryKey: ['availability', turf._id] });
    },
  });

  return (
    <section className="panel self-start p-4 sm:p-6 lg:sticky lg:top-6">
      <h2 className="text-3xl">Book your hour</h2>
      <div className="mt-4">
        <SlotPicker turfId={turf._id} date={date} hour={hour} onDateChange={setDate} onHourChange={setHour} />
      </div>
      <div className="mt-5 space-y-3">
        {hour !== null && (
          <p className="flex items-end justify-between gap-4">
            <span>{dateLabel(date)}<br />{slotLabel(hour)}</span>
            <strong className="narrow text-4xl">{money(turf.pricePerHour)}</strong>
          </p>
        )}
        <FormError error={book.error} />
        {!user && (
          <Link href={`/login?redirect=${encodeURIComponent(thisPage)}`} className="btn-lime w-full">Log in to book</Link>
        )}
        {user?.role === 'player' && (
          <button type="button" className="btn-lime w-full" disabled={hour === null || book.isPending || book.isSuccess} onClick={() => book.mutate()}>
            {book.isPending || book.isSuccess ? 'Opening payment…' : 'Book and pay'}
          </button>
        )}
        {user && user.role !== 'player' && <p className="text-muted">Only player accounts can book a turf.</p>}
      </div>
    </section>
  );
}
