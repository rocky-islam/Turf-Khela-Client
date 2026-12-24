'use client';

import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { dateLabel, hourLabel, money, slotLabel } from '@/lib/format';
import SlotPicker from './SlotPicker';
import BookingProgress from './BookingProgress';
import StatusBadge, { paymentLabel } from './StatusBadge';
import { FormError } from './States';

export default function BookingCard({ booking, role }) {
  const queryClient = useQueryClient();
  const [isMoving, setIsMoving] = useState(false);
  const [date, setDate] = useState(booking.date);
  const [hour, setHour] = useState(null);

  const path = `/bookings/${booking._id}`;
  const action = useMutation({
    mutationFn: ({ url = path, ...options }) => api(url, options),
    onSuccess: (data) => {
      if (data.url) return window.location.assign(data.url); // Stripe payment page
      setIsMoving(false);
    },
    // Refresh after errors too: the booking may have changed in the meantime
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
      queryClient.invalidateQueries({ queryKey: ['stats'] });
    },
  });

  const setStatus = (status) => action.mutate({ url: `${path}/status`, method: 'PATCH', body: { status } });
  const cancel = () => {
    const refundNote = booking.paymentStatus === 'paid' ? ' The payment will be refunded.' : '';
    if (window.confirm(`Cancel this booking?${refundNote}`)) setStatus('Cancelled');
  };
  const remove = () => {
    if (window.confirm('Delete this booking from your history?')) action.mutate({ method: 'DELETE' });
  };

  const { status } = booking;
  const isPlayer = role === 'player';
  const isOwner = role === 'owner';
  const busy = action.isPending;

  return (
    <li className="panel p-4 sm:p-5">
      <div className="flex flex-wrap items-start gap-x-5 gap-y-3">
        <p aria-hidden="true" className={`narrow w-20 rounded-md py-3 text-center text-3xl ${status === 'Cancelled' ? 'bg-chalk text-muted' : 'bg-ink text-white'}`}>
          {hourLabel(booking.hour)}
        </p>
        <div className="mr-auto min-w-0 flex-1 basis-48">
          <h2 className="text-2xl">{booking.turfName}</h2>
          <p className="mt-1">{dateLabel(booking.date)}, {slotLabel(booking.hour)}</p>
          {!isPlayer && booking.player && (
            <p className="break-all text-muted">{booking.player.name} ({booking.player.email})</p>
          )}
        </div>
        <div className="sm:text-right">
          <StatusBadge status={status} />
          <p className="mt-1">{money(booking.amount)}, {paymentLabel(booking.paymentStatus)}</p>
        </div>
      </div>

      <BookingProgress status={status} />

      <div className="mt-4 flex flex-wrap gap-2 empty:hidden">
        {isPlayer && status === 'Pending' && (
          <button
            type="button" className="btn-lime" disabled={busy}
            onClick={() => action.mutate({ url: '/payments/checkout', method: 'POST', body: { bookingId: booking._id } })}
          >
            Pay now
          </button>
        )}
        {isPlayer && ['Pending', 'Paid'].includes(status) && (
          <>
            <button type="button" className="btn-outline" onClick={() => setIsMoving(!isMoving)} aria-expanded={isMoving}>
              Change time
            </button>
            <button type="button" className="btn-danger" disabled={busy} onClick={cancel}>Cancel booking</button>
          </>
        )}
        {isPlayer && status === 'Cancelled' && booking.paymentStatus === 'unpaid' && (
          <button type="button" className="btn-danger" disabled={busy} onClick={remove}>Delete</button>
        )}
        {isOwner && status === 'Paid' && (
          <>
            <button type="button" className="btn-primary" disabled={busy} onClick={() => setStatus('Approved')}>Approve</button>
            <button type="button" className="btn-danger" disabled={busy} onClick={cancel}>Decline and refund</button>
          </>
        )}
        {isOwner && status === 'Approved' && (
          <button type="button" className="btn-primary" disabled={busy} onClick={() => setStatus('Completed')}>
            Mark as completed
          </button>
        )}
      </div>

      {isMoving && (
        <div className="mt-4 max-w-xl border-t border-line pt-4">
          <SlotPicker turfId={booking.turf} date={date} hour={hour} onDateChange={setDate} onHourChange={setHour} />
          <button
            type="button" className="btn-primary mt-4" disabled={hour === null || busy}
            onClick={() => action.mutate({ method: 'PATCH', body: { date, hour } })}
          >
            Save new time
          </button>
        </div>
      )}
      <div className="mt-3 empty:hidden"><FormError error={action.error} /></div>
    </li>
  );
}
