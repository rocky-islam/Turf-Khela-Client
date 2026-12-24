import Icon from './Icon';

const STEPS = [
  ['calendar', 'Pick a free hour', 'Every turf shows its free hours, so there is no need to phone around.'],
  ['card', 'Pay online', 'Your hour is held for 35 minutes while you pay by card.'],
  ['check', 'Get approved and play', 'The owner confirms your booking. If they decline, you get the full amount back.'],
];

export default function Steps() {
  return (
    <ol className="grid gap-10 md:grid-cols-3">
      {STEPS.map(([icon, title, text], index) => (
        <li key={title}>
          <span className="grid size-14 place-items-center rounded-full bg-ink text-lime"><Icon name={icon} className="size-6" /></span>
          <h3 className="mt-5 text-2xl">{index + 1}. {title}</h3>
          <p className="mt-2 max-w-sm text-lg text-muted">{text}</p>
        </li>
      ))}
    </ol>
  );
}
