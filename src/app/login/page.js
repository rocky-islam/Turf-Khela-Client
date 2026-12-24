import { Suspense } from 'react';
import AuthForm from '@/components/AuthForm';
import { Loading } from '@/components/States';

export const metadata = { title: 'Log in' };

export default function Page() {
  return (
    <div className="px-4">
      <Suspense fallback={<Loading />}>
        <AuthForm mode="login" />
      </Suspense>
    </div>
  );
}
