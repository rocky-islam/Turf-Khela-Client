import PolicyPage from '@/components/PolicyPage';

export const metadata = { title: 'Terms of use' };

const SECTIONS = [
  ['What TurfKhela does', 'TurfKhela shows turfs and their free hours, and takes bookings and payments for them. The turfs are run by their owners, not by TurfKhela. This is a demo project, and payments run in Stripe test mode.'],
  ['Your account', 'Use your own name and email address, and keep your password to yourself. A player account can book turfs. An owner account can list them.'],
  ['Booking and paying', 'A booking is for one hour at one turf. We hold the hour for 35 minutes while you pay. The booking is confirmed when the owner approves it.'],
  ['Changing and cancelling', 'You can change or cancel a booking until the owner approves it. The page about cancellation and refunds explains the details.'],
  ['If you list a turf', 'Give the correct address, opening hours and price, and only list a turf that you are allowed to rent out. Use only photos that you have the right to use. Approve or decline paid bookings in good time.'],
  ['Blocked accounts', 'An admin can block an account that is misused. A blocked account cannot log in, and turfs of a blocked owner cannot be booked.'],
];

export default function TermsPage() {
  return <PolicyPage title="Terms of use" current="/terms" sections={SECTIONS} />;
}
