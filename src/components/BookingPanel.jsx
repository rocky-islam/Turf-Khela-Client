'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { dateLabel, money, slotLabel } from '@/lib/format';
import { useAuth } from '@/hooks/useAuth';
import SlotPicker from './SlotPicker';
import { FormError } from './States';

export default function BookingPanel({ turf }) {
  const { user } = useAuth();
  const router = useRouter();
  const queryClient = useQueryClient();
  const [date, setDate] = useState('');
  const [hour, setHour] = useState(null);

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
    <section className="panel self-start p-5 sm:p-6">
      <h2 className="text-3xl">Book your hour</h2>
      <div className="mt-4">
        <SlotPicker turfId={turf._id} date={date} hour={hour} onDateChange={setDate} onHourChange={setHour} />
      </div>
      <div className="mt-6 space-y-3 border-t border-line pt-5">
        {hour !== null && (
          <p className="flex justify-between gap-4">
            <span>{dateLabel(date)}, {slotLabel(hour)}</span>
            <strong>{money(turf.pricePerHour)}</strong>
          </p>
        )}
        <FormError error={book.error} />
        {!user && (
          <Link href={`/login?redirect=/turfs/${turf._id}`} className="btn-primary w-full">Log in to book</Link>
        )}
        {user?.role === 'player' && (
          <button type="button" className="btn-primary w-full" disabled={hour === null || book.isPending || book.isSuccess} onClick={() => book.mutate()}>
            {book.isPending || book.isSuccess ? 'Opening payment…' : 'Book and pay'}
          </button>
        )}
        {user && user.role !== 'player' && <p className="text-muted">Only player accounts can book a turf.</p>}
      </div>
    </section>
  );
}
