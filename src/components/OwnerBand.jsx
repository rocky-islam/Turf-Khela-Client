import Image from 'next/image';
import Link from 'next/link';

// Invites turf owners. Used on the home, about and how it works pages.
export default function OwnerBand() {
  return (
    <section className="bg-ink text-white">
      <div className="wrap grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div>
          <h2>Own a turf? Fill your empty hours</h2>
          <p className="mt-4 max-w-xl text-lg text-white/80">
            Set your opening hours and your price. Players book and pay online, and you approve each booking from your dashboard. The same hour is never sold twice.
          </p>
          <Link href="/register?role=owner" className="btn-primary mt-8">List your turf</Link>
        </div>
        <div className="relative h-64 overflow-hidden rounded-2xl sm:h-96">
          <Image src="/photos/owners.jpg" alt="A grass pitch under floodlights at night" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
