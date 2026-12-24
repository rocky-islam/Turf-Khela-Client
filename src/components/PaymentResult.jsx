'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { dateLabel, money, slotLabel } from '@/lib/format';
import { ErrorBox, Loading } from './States';

export default function PaymentResult() {
  const sessionId = useSearchParams().get('session_id') || '';
  // Coming to this page proves nothing. The server asks Stripe if the money arrived.
  // Asking twice is harmless, so a page reload is safe.
  const { data, isPending, error, refetch } = useQuery({
    queryKey: ['confirm-payment', sessionId],
    queryFn: () => api('/payments/confirm', { method: 'POST', body: { sessionId } }),
  });

  if (isPending) return <Loading label="Checking your payment" />;
  if (error) return <ErrorBox error={error} onRetry={refetch} />;

  const { booking } = data;
  const isCancelled = booking.status === 'Cancelled';
  return (
    <div className="panel overflow-hidden text-center">
      <h1 className={`px-6 py-8 text-5xl ${isCancelled ? 'bg-chalk' : 'bg-lime'}`}>{isCancelled ? 'This booking was cancelled' : 'Payment received'}</h1>
      <div className="p-6 sm:p-8">
        <p className="narrow text-3xl">{booking.turfName}</p>
        <p className="mt-2">{dateLabel(booking.date)}, {slotLabel(booking.hour)}</p>
        <p className="mt-1 font-semibold">{money(booking.amount)}</p>
        <p className="mt-4 text-muted">
          {isCancelled ? 'See your bookings for the refund status.' : 'The turf owner will now approve your booking.'}
        </p>
        <Link href="/dashboard/bookings" className="btn-primary mt-6">See my bookings</Link>
      </div>
    </div>
  );
}
