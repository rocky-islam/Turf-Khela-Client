'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { dateLabel, money, slotLabel } from '@/lib/format';
import { Empty, ErrorBox, Loading } from './States';

export default function PaymentResult() {
  const sessionId = useSearchParams().get('session_id') || '';
  // Coming to this page proves nothing. The server asks Stripe if the money arrived.
  // Asking twice is harmless, so a page reload is safe.
  const { data, isPending, error, refetch } = useQuery({
    queryKey: ['confirm-payment', sessionId],
    queryFn: () => api('/payments/confirm', { method: 'POST', body: { sessionId } }),
    enabled: Boolean(sessionId),
  });

  if (!sessionId) {
    return (
      <Empty title="No payment to check">
        <Link href="/dashboard/bookings" className="btn-primary mt-4">See my bookings</Link>
      </Empty>
    );
  }
  if (isPending) return <Loading label="Checking your payment" />;
  if (error) return <ErrorBox error={error} onRetry={refetch} />;

  const { booking } = data;
  const isCancelled = booking.status === 'Cancelled';
  return (
    <div className="text-center">
      <h1>{isCancelled ? 'This booking was cancelled' : 'Payment received'}</h1>
      <p className="mt-2 text-muted">
        {isCancelled ? 'See your bookings for the refund status.' : 'The turf owner will now approve your booking.'}
      </p>
      <p className="mt-8 text-lg font-semibold">{dateLabel(booking.date)}, {slotLabel(booking.hour)}</p>
      <p>{booking.turfName}</p>
      <p>{money(booking.amount)}</p>
      <Link href="/dashboard/bookings" className="btn-primary mt-8">See my bookings</Link>
    </div>
  );
}
