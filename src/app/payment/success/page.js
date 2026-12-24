import { Suspense } from 'react';
import PaymentResult from '@/components/PaymentResult';
import PrivateRoute from '@/components/PrivateRoute';
import { Loading } from '@/components/States';

export const metadata = { title: 'Payment' };

export default function PaymentSuccessPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-16">
      <Suspense fallback={<Loading />}>
        <PrivateRoute roles={['player']}>
          <PaymentResult />
        </PrivateRoute>
      </Suspense>
    </div>
  );
}
