const STEPS = ['Pending', 'Paid', 'Approved', 'Completed'];

// How far a booking has come. A cancelled booking has left this road, so it shows nothing.
export default function BookingProgress({ status }) {
  const current = STEPS.indexOf(status);
  if (current === -1) return null;
  return (
    <ol aria-label="Booking progress" className="mt-4 grid grid-cols-4 gap-1 text-sm">
      {STEPS.map((step, index) => (
        <li
          key={step} aria-current={index === current ? 'step' : undefined}
          className={`border-t-4 pt-1 ${index <= current ? 'border-pitch' : 'border-line text-muted'} aria-[current=step]:font-semibold`}
        >
          {step}
        </li>
      ))}
    </ol>
  );
}
