// The database words are short. People need to know what happens next.
const STATUS_LABELS = {
  Pending: 'Waiting for payment',
  Paid: 'Waiting for approval',
  Approved: 'Approved',
  Completed: 'Completed',
  Cancelled: 'Cancelled',
};
const COLORS = { Approved: 'text-pitch', Completed: 'text-muted', Cancelled: 'text-muted' };

export default function StatusBadge({ status }) {
  return <span className={`font-semibold ${COLORS[status] || ''}`}>{STATUS_LABELS[status]}</span>;
}

const PAYMENT_LABELS = {
  unpaid: 'not paid', paid: 'paid', refunded: 'refunded', refund_failed: 'refund failed',
};
export const paymentLabel = (paymentStatus) => PAYMENT_LABELS[paymentStatus];
