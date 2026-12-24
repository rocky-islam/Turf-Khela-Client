const COLORS = {
  Pending: 'bg-willow text-ink',
  Paid: 'bg-[#dbe9ff] text-[#173f7a]',
  Approved: 'bg-lime text-ink',
  Completed: 'bg-ink text-white',
  Cancelled: 'bg-chalk text-muted',
};

export default function StatusBadge({ status }) {
  return <span className={`inline-block rounded px-2.5 py-1 text-sm leading-tight font-semibold ${COLORS[status]}`}>{status}</span>;
}

const PAYMENT_LABELS = {
  unpaid: 'Not paid', paid: 'Paid', refunded: 'Refunded', refund_failed: 'Refund failed',
};
export const paymentLabel = (paymentStatus) => PAYMENT_LABELS[paymentStatus];
