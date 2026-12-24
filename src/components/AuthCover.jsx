import Image from 'next/image';

// The photo next to the login and register forms. Small screens show only the form.
export default function AuthCover() {
  return (
    <div className="relative isolate hidden items-end overflow-hidden bg-ink p-12 text-white lg:flex">
      <Image src="/photos/football-1.jpg" alt="" fill preload sizes="50vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/50 to-ink/10" />
      <p className="max-w-lg text-4xl leading-tight font-bold text-balance">Your team is ready. Now get the pitch.</p>
    </div>
  );
}
