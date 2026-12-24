// The database words are short. People need to know what happens next.
export const STATUS_LABELS = {
  Pending: 'Waiting for payment',
  Paid: 'Waiting for approval',
  Approved: 'Approved',
  Completed: 'Completed',
  Cancelled: 'Cancelled',
};
const COLORS = {
  Pending: 'bg-[#fdeec8]',
  Paid: 'bg-[#dce9fb]',
  Approved: 'bg-[#d9f7d1]',
  Completed: 'bg-ink text-white',
  Cancelled: 'bg-mist text-muted',
};

export default function StatusBadge({ status }) {
  return <span className={`inline-block rounded-full px-3 py-0.5 text-sm font-semibold ${COLORS[status]}`}>{STATUS_LABELS[status]}</span>;
}

const PAYMENT_LABELS = {
  unpaid: 'not paid', paid: 'paid', refunded: 'refunded', refund_failed: 'refund failed',
};
export const paymentLabel = (paymentStatus) => PAYMENT_LABELS[paymentStatus];
