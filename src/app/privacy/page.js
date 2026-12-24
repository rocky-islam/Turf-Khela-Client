export const metadata = { title: 'Privacy policy' };

const SECTIONS = [
  ['What we save', 'Your name, your email address, your role, and your bookings with their payment status. If you sign up with a password, we save only a hash of it, never the password itself. If you log in with Google, we also save your Google account ID.'],
  ['What we get from Google', 'Only your name, your email address and your Google account ID. We use them to create your account and log you in, and for nothing else. We cannot see your Google password, contacts or files.'],
  ['Payments', 'Stripe handles all payments on its own page. We send Stripe your email address, the turf name and the amount. Your card details never reach our server. This is a demo project, and payments run in Stripe test mode.'],
  ['Who can see your data', 'The owner of a turf you book can see your name, your email address and that booking. Admins can see all users, bookings and payments. We do not sell your data or show ads.'],
  ['Cookies', 'We use one cookie of our own. It keeps you logged in for up to 7 days and is removed when you log out. Google and Stripe may set their own cookies when you use their login button or payment page.'],
  ['Where the data is kept', 'In a MongoDB Atlas database that only our server can use.'],
];

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="page-title">Privacy policy</h1>
      <p className="mt-2 text-muted">Last updated: 24 December 2026</p>
      {SECTIONS.map(([title, text]) => (
        <section key={title} className="mt-8">
          <h2 className="text-2xl">{title}</h2>
          <p className="mt-2">{text}</p>
        </section>
      ))}
      <section className="mt-8">
        <h2 className="text-2xl">Questions, or deleting your data</h2>
        <p className="mt-2">
          Open an issue on our{' '}
          <a href="https://github.com/rocky-islam/Turf-Khela-Client/issues" className="font-semibold text-pitch underline">
            GitHub page
          </a>
          . Issues are public, so please do not write personal details there.
        </p>
      </section>
    </article>
  );
}
