import PolicyPage from '@/components/PolicyPage';

export const metadata = { title: 'Privacy policy' };

const SECTIONS = [
  ['What we save', 'Your name, your email address, your role, and your bookings with their payment status. If you sign up with a password, we save only a hash of it, never the password itself. If you log in with Google, we also save your Google account ID.'],
  ['What we get from Google', 'Only your name, your email address and your Google account ID. We use them to create your account and log you in, and for nothing else. We cannot see your Google password, contacts or files.'],
  ['Payments', 'Stripe handles all payments on its own page. We send Stripe your email address, the turf name and the amount. Your card details never reach our server. This is a demo project, and payments run in Stripe test mode.'],
  ['Who can see your data', 'The owner of a turf you book can see your name, your email address and that booking. Admins can see all users, bookings and payments. We do not sell your data or show ads.'],
  ['Cookies', 'We use one cookie of our own. It keeps you logged in for up to 7 days and is removed when you log out. Google and Stripe may set their own cookies when you use their login button or payment page.'],
  ['Where the data is kept', 'In a MongoDB Atlas database that only our server can use.'],
  ['Deleting your data', 'Ask us through the help page. Contact there is public, so please do not write personal details in your message.'],
];

export default function PrivacyPage() {
  return <PolicyPage title="Privacy policy" current="/privacy" sections={SECTIONS} />;
}
