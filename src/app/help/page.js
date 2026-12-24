import Faq from '@/components/Faq';
import PageHeader from '@/components/PageHeader';
import { FAQ } from '@/lib/faq';

export const metadata = { title: 'Help and contact' };

export default function HelpPage() {
  return (
    <>
      <PageHeader title="Help and contact">Answers about booking, paying and listing a turf.</PageHeader>
      <div className="wrap grid gap-12 py-12 lg:grid-cols-[2fr_1fr] lg:gap-16 lg:py-16">
        <Faq items={FAQ} />
        <aside className="self-start rounded-2xl bg-mist p-6 sm:p-8">
          <h2 className="text-2xl sm:text-2xl">Still stuck?</h2>
          <p className="mt-3 text-muted">
            Write to us on our GitHub page and we will answer there. Messages are public, so please leave out personal details.
          </p>
          <a href="https://github.com/rocky-islam/Turf-Khela-Client/issues" className="btn-outline mt-6">Write to us</a>
        </aside>
      </div>
    </>
  );
}
