'use client';

import { useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { money } from '@/lib/format';
import Pagination from '@/components/Pagination';
import PrivateRoute from '@/components/PrivateRoute';
import { Empty, ErrorBox, Loading } from '@/components/States';
import { paymentLabel } from '@/components/StatusBadge';

function Payments() {
  const [page, setPage] = useState(1);
  const { data, isPending, error, refetch } = useQuery({
    queryKey: ['payments', page],
    queryFn: () => api(`/payments?page=${page}`),
    placeholderData: keepPreviousData,
  });

  if (isPending) return <Loading label="Loading payments" />;
  if (error) return <ErrorBox error={error} onRetry={refetch} />;
  return (
    <>
      <h1 className="mb-6 text-3xl sm:text-4xl">Payments</h1>
      {data.payments.length === 0 ? (
        <Empty title="No payments yet">Payments show up here after a player pays.</Empty>
      ) : (
        <ul className="card divide-y divide-line px-4 sm:px-6">
          {data.payments.map((payment) => (
            <li key={payment._id} className="flex justify-between gap-6 py-4">
              <div className="min-w-0">
                <p className="font-semibold wrap-anywhere">{payment.turfName}</p>
                <p className="wrap-anywhere text-muted">{payment.player?.email}</p>
                <p className="text-muted">
                  {new Date(payment.paidAt).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Dhaka' })}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <p className="font-semibold tabular-nums">{money(payment.amount)}</p>
                <p className="text-muted">{paymentLabel(payment.paymentStatus)}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
      <Pagination page={data.page} totalPages={data.totalPages} onChange={setPage} />
    </>
  );
}

export default function PaymentsPage() {
  return <PrivateRoute roles={['admin']}><Payments /></PrivateRoute>;
}
