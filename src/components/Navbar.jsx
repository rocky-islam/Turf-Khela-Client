'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';

export default function Navbar() {
  const { user, isPending, logout } = useAuth();
  const linkStyle = 'py-3 underline-offset-8 hover:underline';
  return (
    <header className="bg-ink text-white">
      <nav aria-label="Main" className="mx-auto flex min-h-16 max-w-6xl items-center gap-x-4 px-4 sm:gap-x-7">
        <Link href="/" className="narrow mr-auto flex items-center gap-2 text-2xl sm:text-3xl">
          <Image src="/logo.png" alt="" width={560} height={527} sizes="56px" loading="eager" className="h-11 w-auto sm:h-13" />
          {/* Phones have no room for the name next to the logo, but screen readers still get it */}
          <span className="max-sm:sr-only">TurfKhela</span>
        </Link>
        <Link href="/turfs" className={linkStyle}>Turfs</Link>
        {user && (
          <>
            <Link href="/dashboard" className={linkStyle}>Dashboard</Link>
            <button type="button" onClick={logout} className={linkStyle}>Log out</button>
          </>
        )}
        {!user && !isPending && (
          <>
            <Link href="/login" className={linkStyle}>Log in</Link>
            <Link href="/register" className="btn-outline px-4">Sign up</Link>
          </>
        )}
      </nav>
    </header>
  );
}
