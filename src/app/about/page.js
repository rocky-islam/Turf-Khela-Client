import Image from 'next/image';
import OwnerBand from '@/components/OwnerBand';
import PageHeader from '@/components/PageHeader';
import TurfFacts from '@/components/TurfFacts';

export const metadata = { title: 'About us' };

const PROMISES = [
  ['Free means free', 'The hours you see come straight from the booking system, not from a list somebody updates by hand.'],
  ['One hour, one team', 'If two teams go for the same hour at the same moment, only one booking goes through.'],
  ['Declined means refunded', 'If the owner cannot take your booking, you get the full amount back.'],
];

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About TurfKhela">We make it easy to find a free turf in Bangladesh and get your team on it.</PageHeader>
      <section className="wrap grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div>
          <h2>Why we built it</h2>
          <div className="mt-4 max-w-xl space-y-4 text-lg text-muted">
            <p>Getting a turf usually means phoning one place after another to ask what is free. Now and then the same hour goes to two teams, and somebody has to go home.</p>
            <p>TurfKhela shows every free hour, takes the payment online, and gives each hour to one team only. Owners get their bookings in one place and stay in charge of who plays when.</p>
          </div>
          <TurfFacts />
        </div>
        <div className="relative h-72 overflow-hidden rounded-2xl sm:h-[30rem]">
          <Image src="/photos/about.jpg" alt="A man kicking a ball on a sunny field" fill preload sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      </section>
      <section className="bg-mist">
        <div className="wrap py-16 lg:py-24">
          <h2>What you can count on</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {PROMISES.map(([title, text]) => (
              <div key={title} className="border-t-4 border-lime pt-5">
                <h3 className="text-2xl">{title}</h3>
                <p className="mt-2 text-lg text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <OwnerBand />
    </>
  );
}
