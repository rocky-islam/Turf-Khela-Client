'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { dateLabel, firstBookableDate, isBookableDate, money, slotLabel } from '@/lib/format';
import { slotsQuery } from '@/lib/slots';
import { useAuth } from '@/hooks/useAuth';
import SlotPicker from './SlotPicker';
import { FormError } from './States';

export default function BookingPanel({ turf }) {
  const { user } = useAuth();
  const router = useRouter();
  const queryClient = useQueryClient();

  // The timetable links here with ?date=...&hour=..., so that hour is already chosen
  const searchParams = useSearchParams();
  const urlDate = searchParams.get('date');
  const hasUrlDate = isBookableDate(urlDate);
  const [date, setDate] = useState(hasUrlDate ? urlDate : firstBookableDate);
  const [hour, setHour] = useState(hasUrlDate && searchParams.has('hour') ? Number(searchParams.get('hour')) : null);

  // The wanted hour counts only while the server says it is free. Somebody else may have taken it.
  const { data: slots } = useQuery({ ...slotsQuery(turf._id, date), enabled: Boolean(date) });
  const isFree = Boolean(slots?.some((slot) => slot.hour === hour && slot.available));
  const isTaken = Boolean(slots) && hour !== null && !isFree;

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
    onError: () => queryClient.invalidateQueries({ queryKey: ['availability', turf._id] }),
  });
  const isPaying = book.isPending || book.isSuccess;

  function chooseHour(newHour) {
    book.reset(); // a new choice clears the old error
    setHour(newHour);
  }

  // After login they come back to this turf with the same hour chosen
  const thisPage = isFree ? `/turfs/${turf._id}?date=${date}&hour=${hour}` : `/turfs/${turf._id}`;

  return (
    <div className="grid gap-x-12 lg:grid-cols-[minmax(0,1fr)_22rem] xl:gap-x-20 xl:grid-cols-[minmax(0,1fr)_26rem]">
      <SlotPicker turfId={turf._id} date={date} hour={hour} onDateChange={setDate} onHourChange={chooseHour} />

      {/* Always on the screen: at the side on wide screens, at the bottom on phones */}
      <section
        aria-label="Your booking"
        className="sticky bottom-0 z-10 -mx-4 mt-6 flex flex-wrap items-center gap-3 border-t border-line bg-white p-4 lg:top-8 lg:bottom-auto lg:mx-0 sm:-mx-6 sm:px-6 lg:mt-0 lg:flex-col lg:items-stretch lg:self-start lg:rounded-2xl lg:border-2 lg:border-ink lg:p-7"
      >
        <div className="flex-1" aria-live="polite">
          <p><strong className="text-2xl lg:text-4xl">{money(turf.pricePerHour)}</strong> <span className="text-muted max-sm:sr-only">for one hour</span></p>
          {isFree && !isPaying && <p>{dateLabel(date)}<br />{slotLabel(hour)}</p>}
          {isPaying && <p>Taking you to the payment page</p>}
          {!isFree && !isTaken && !isPaying && <p className="text-muted">Choose a free hour</p>}
          {isTaken && !book.error && !isPaying && <p className="text-foul">That hour is not free. Choose another one.</p>}
          <FormError error={book.error} />
        </div>
        {!user && <Link href={`/login?redirect=${encodeURIComponent(thisPage)}`} className="btn-primary">Log in to book</Link>}
        {user?.role === 'player' && (
          <button type="button" className="btn-primary" disabled={!isFree || isPaying} onClick={() => book.mutate()}>
            {isPaying ? 'Please wait…' : 'Book and pay'}
          </button>
        )}
        {user && user.role !== 'player' && <p className="text-muted">Only player accounts can book.</p>}
      </section>
    </div>
  );
}
