import PolicyPage from '@/components/PolicyPage';

export const metadata = { title: 'Cancellation and refunds' };

const SECTIONS = [
  ['Before you pay', 'You can cancel at any time, and nothing is charged. If you do not pay within 35 minutes, the booking is cancelled for you and the hour opens up again.'],
  ['After you pay, before the owner approves', 'You can still cancel from your bookings page. The full amount is refunded.'],
  ['If the owner declines', 'The booking is cancelled and the full amount is refunded. You do not need to do anything.'],
  ['After the owner approves', 'The booking is final. It can no longer be moved, cancelled or refunded on the site.'],
  ['How refunds are paid', 'Refunds go through Stripe to the card you paid with. Your bookings page shows when a payment has been refunded. If it says "refund failed", contact us.'],
];

export default function RefundsPage() {
  return <PolicyPage title="Cancellation and refunds" current="/refunds" sections={SECTIONS} />;
}
