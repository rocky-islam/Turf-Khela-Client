'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { safePath } from '@/lib/format';
import { useAuth } from '@/hooks/useAuth';
import GoogleButton from './GoogleButton';
import { FormError } from './States';

// Used by both /login and /register
export default function AuthForm({ mode }) {
  const isRegister = mode === 'register';
  const router = useRouter();
  const redirect = useSearchParams().get('redirect');
  const { setUser } = useAuth();

  const auth = useMutation({
    mutationFn: ({ path, body }) => api(path, { method: 'POST', body }),
    onSuccess: ({ user }) => {
      setUser(user);
      router.replace(safePath(redirect)); // back to the page they wanted, or the dashboard
    },
  });

  function handleSubmit(event) {
    event.preventDefault();
    const body = Object.fromEntries(new FormData(event.currentTarget));
    auth.mutate({ path: isRegister ? '/auth/register' : '/auth/login', body });
  }

  const otherPage = isRegister ? '/login' : '/register';
  const otherLink = redirect ? `${otherPage}?redirect=${encodeURIComponent(redirect)}` : otherPage;

  return (
    <div className="panel mx-auto my-12 w-full max-w-md p-6 sm:p-8">
      <h1 className="text-4xl">{isRegister ? 'Create your account' : 'Log in'}</h1>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {isRegister && (
          <label className="block">
            <span className="mb-1 block font-medium">Name</span>
            <input name="name" required minLength={2} maxLength={60} autoComplete="name" className="field" />
          </label>
        )}
        <label className="block">
          <span className="mb-1 block font-medium">Email</span>
          <input name="email" type="email" required autoComplete="email" className="field" />
        </label>
        <label className="block">
          <span className="mb-1 block font-medium">Password</span>
          <input
            name="password" type="password" required maxLength={72}
            minLength={isRegister ? 6 : 1}
            autoComplete={isRegister ? 'new-password' : 'current-password'}
            className="field"
          />
          {isRegister && <span className="mt-1 block text-sm text-muted">At least 6 characters</span>}
        </label>
        {isRegister && (
          <fieldset>
            <legend className="mb-1 font-medium">I want to</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {[['player', 'Book turfs'], ['owner', 'List my turf']].map(([value, label]) => (
                <label key={value} className="flex min-h-11 items-center gap-2 rounded-md border border-line px-3 has-checked:border-pitch has-checked:bg-chalk">
                  <input type="radio" name="role" value={value} defaultChecked={value === 'player'} className="accent-pitch" />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
        )}
        <FormError error={auth.error} />
        <button className="btn-primary w-full" disabled={auth.isPending}>
          {auth.isPending ? 'Please wait…' : isRegister ? 'Create account' : 'Log in'}
        </button>
      </form>
      <GoogleButton onCredential={(credential) => auth.mutate({ path: '/auth/google', body: { credential } })} />
      <p className="mt-6 text-center text-muted">
        {isRegister ? 'Already have an account?' : 'New here?'}{' '}
        <Link href={otherLink} className="font-semibold text-pitch underline">
          {isRegister ? 'Log in' : 'Create an account'}
        </Link>
      </p>
    </div>
  );
}
