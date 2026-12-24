import Link from 'next/link';
import OwnerBand from '@/components/OwnerBand';
import PageHeader from '@/components/PageHeader';
import Steps from '@/components/Steps';

export const metadata = { title: 'How it works' };

const STATUSES = [
  ['Waiting for payment', 'The hour is held for you for 35 minutes.'],
  ['Waiting for approval', 'You have paid. The turf owner now says yes or no.'],
  ['Approved', 'The hour is yours. Go and play.'],
  ['Completed', 'The game has been played.'],
  ['Cancelled', 'You cancelled, the owner declined, or the payment was not finished in time.'],
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHeader title="How it works">From a free hour to a confirmed game in three steps.</PageHeader>
      <section className="wrap py-16 lg:py-24">
        <Steps />
        <Link href="/turfs" className="btn-primary mt-12">Find a turf</Link>
      </section>
      <section className="bg-mist">
        <div className="wrap grid gap-8 py-16 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:py-24">
          <div>
            <h2>What your booking status means</h2>
            <p className="mt-3 text-lg text-muted">You can see it in your dashboard at any time.</p>
          </div>
          <dl className="divide-y divide-line border-y border-line">
            {STATUSES.map(([status, text]) => (
              <div key={status} className="grid gap-1 py-5 sm:grid-cols-[14rem_1fr]">
                <dt className="text-lg font-semibold">{status}</dt>
                <dd className="text-lg text-muted">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <OwnerBand />
    </>
  );
}
