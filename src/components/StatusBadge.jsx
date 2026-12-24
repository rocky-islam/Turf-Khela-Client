const COLORS = {
  Pending: 'bg-flood text-ink',
  Paid: 'bg-[#dbe9ff] text-[#173f7a]',
  Approved: 'bg-[#d5f0e0] text-[#0f5233]',
  Completed: 'bg-ink text-white',
  Cancelled: 'bg-line text-muted',
};

export default function StatusBadge({ status }) {
  return <span className={`rounded px-2 py-0.5 text-sm font-semibold ${COLORS[status]}`}>{status}</span>;
}

const PAYMENT_LABELS = {
  unpaid: 'Not paid', paid: 'Paid', refunded: 'Refunded', refund_failed: 'Refund failed',
};
export const paymentLabel = (paymentStatus) => PAYMENT_LABELS[paymentStatus];
