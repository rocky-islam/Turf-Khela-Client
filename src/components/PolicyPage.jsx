import Link from 'next/link';
import PageHeader from './PageHeader';

const POLICIES = [['/privacy', 'Privacy policy'], ['/terms', 'Terms of use'], ['/refunds', 'Cancellation and refunds']];

// The same layout for all three policies. "current" is the address of the open one.
export default function PolicyPage({ title, current, sections }) {
  return (
    <>
      <PageHeader title={title}>Last updated: 24 December 2026</PageHeader>
      <div className="wrap grid gap-10 py-12 lg:grid-cols-[16rem_1fr] lg:gap-16 lg:py-16">
        <nav aria-label="Policies" className="flex flex-wrap gap-2 self-start lg:flex-col">
          {POLICIES.map(([href, label]) => (
            <Link
              key={href} href={href} aria-current={href === current ? 'page' : undefined}
              className="flex min-h-11 items-center rounded-lg px-4 hover:bg-mist aria-[current=page]:bg-ink aria-[current=page]:font-semibold aria-[current=page]:text-white"
            >
              {label}
            </Link>
          ))}
        </nav>
        <article className="max-w-3xl space-y-9">
          {sections.map(([heading, text]) => (
            <section key={heading}>
              <h2 className="text-2xl sm:text-2xl">{heading}</h2>
              <p className="mt-2 text-lg text-muted">{text}</p>
            </section>
          ))}
          <section>
            <h2 className="text-2xl sm:text-2xl">Questions</h2>
            <p className="mt-2 text-lg text-muted">See <Link href="/help" className="link">Help and contact</Link>.</p>
          </section>
        </article>
      </div>
    </>
  );
}
