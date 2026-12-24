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
      <h1 className="mb-6 text-4xl">Payments</h1>
      {data.payments.length === 0 ? (
        <Empty title="No payments yet">Payments show up here after a player pays.</Empty>
      ) : (
        <div className="panel overflow-x-auto" tabIndex={0} role="region" aria-label="Payments table">
          <table className="w-full min-w-[640px] text-left">
            <thead className="border-b border-line text-muted">
              <tr>
                {['Paid on', 'Player', 'Turf', 'Amount', 'Payment'].map((title) => (
                  <th key={title} scope="col" className="p-3 font-medium">{title}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {data.payments.map((payment) => (
                <tr key={payment._id}>
                  <td className="p-3 whitespace-nowrap">
                    {new Date(payment.paidAt).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Dhaka' })}
                  </td>
                  <td className="p-3">{payment.player?.email}</td>
                  <td className="p-3">{payment.turfName}</td>
                  <td className="p-3 tabular-nums">{money(payment.amount)}</td>
                  <td className="p-3">{paymentLabel(payment.paymentStatus)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Pagination page={data.page} totalPages={data.totalPages} onChange={setPage} />
    </>
  );
}

export default function PaymentsPage() {
  return <PrivateRoute roles={['admin']}><Payments /></PrivateRoute>;
}
