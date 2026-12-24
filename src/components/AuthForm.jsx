'use client';

import { useEffect } from 'react';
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
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect');
  const firstRole = searchParams.get('role') === 'owner' ? 'owner' : 'player'; // "List your turf" links here with ?role=owner
  const { user, setUser } = useAuth();

  // Runs after a login, and also when somebody who is already logged in opens this page
  useEffect(() => {
    if (user) router.replace(safePath(redirect)); // back to the page they wanted, or the dashboard
  }, [user, redirect, router]);

  const auth = useMutation({
    mutationFn: ({ path, body }) => api(path, { method: 'POST', body }),
    onSuccess: (data) => setUser(data.user),
  });

  function handleSubmit(event) {
    event.preventDefault();
    const body = Object.fromEntries(new FormData(event.currentTarget));
    auth.mutate({ path: isRegister ? '/auth/register' : '/auth/login', body });
  }

  const otherPage = isRegister ? '/login' : '/register';
  const otherLink = redirect ? `${otherPage}?redirect=${encodeURIComponent(redirect)}` : otherPage;

  return (
    <div className="mx-auto w-full max-w-md px-4 py-12 sm:py-20">
      <h1>{isRegister ? 'Create your account' : 'Log in'}</h1>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {isRegister && (
          <label className="block">
            <span className="mb-1 block">Name</span>
            <input name="name" required minLength={2} maxLength={60} autoComplete="name" className="field" />
          </label>
        )}
        <label className="block">
          <span className="mb-1 block">Email</span>
          <input name="email" type="email" required autoComplete="email" className="field" />
        </label>
        <label className="block">
          <span className="mb-1 block">Password</span>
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
            <legend className="mb-1">I want to</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {[['player', 'Book turfs'], ['owner', 'List my turf']].map(([value, label]) => (
                <label key={value} className="flex min-h-11 items-center gap-2 rounded-lg border border-line px-3 has-checked:border-ink has-checked:bg-mist">
                  <input type="radio" name="role" value={value} defaultChecked={value === firstRole} className="accent-pitch" />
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
        <Link href={otherLink} className="link">
          {isRegister ? 'Log in' : 'Create an account'}
        </Link>
      </p>
    </div>
  );
}
