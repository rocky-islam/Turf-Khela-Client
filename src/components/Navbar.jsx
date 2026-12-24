'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import Icon from './Icon';

const LINKS = [['/turfs', 'Find a turf'], ['/how-it-works', 'How it works'], ['/about', 'About'], ['/help', 'Help']];

export default function Navbar() {
  const { user, isPending, logout } = useAuth();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  const links = LINKS.map(([href, label]) => (
    <Link
      key={href} href={href} onClick={close} aria-current={pathname === href ? 'page' : undefined}
      className="flex min-h-12 items-center font-medium decoration-lime decoration-3 underline-offset-8 hover:underline aria-[current=page]:underline"
    >
      {label}
    </Link>
  ));
  const account = user ? (
    <>
      <button type="button" onClick={logout} className="min-h-12 px-2 font-medium hover:underline">Log out</button>
      <Link href="/dashboard" onClick={close} className="btn-primary">Dashboard</Link>
    </>
  ) : !isPending && (
    <>
      <Link href="/login" onClick={close} className="flex min-h-12 items-center px-2 font-medium hover:underline">Log in</Link>
      <Link href="/register" onClick={close} className="btn-primary">Sign up</Link>
    </>
  );

  return (
    <header className="relative z-20 border-b border-line bg-white">
      <nav aria-label="Main" className="wrap flex min-h-18 items-center gap-10">
        <Link href="/" onClick={close} className="flex items-center gap-2.5 text-2xl font-bold">
          <Image src="/logo.png" alt="" width={560} height={527} sizes="60px" loading="eager" className="h-12 w-auto" />
          TurfKhela
        </Link>
        <div className="hidden gap-8 lg:flex">{links}</div>
        <div className="ml-auto hidden items-center gap-4 lg:flex">{account}</div>
        <button
          type="button" className="-mr-2 ml-auto grid size-12 place-items-center lg:hidden"
          aria-expanded={isOpen} aria-label={isOpen ? 'Close menu' : 'Open menu'} onClick={() => setIsOpen(!isOpen)}
        >
          <Icon name={isOpen ? 'close' : 'menu'} className="size-7" />
        </button>
      </nav>
      {isOpen && (
        <div className="absolute inset-x-0 top-full border-y border-line bg-white shadow-lg lg:hidden">
          <div className="wrap py-4">
            {links}
            <div className="mt-3 flex items-center justify-between gap-4 border-t border-line pt-4">{account}</div>
          </div>
        </div>
      )}
    </header>
  );
}
