import Icon from './Icon';

export default function Faq({ items }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map(([question, answer]) => (
        <details key={question} className="group">
          <summary className="flex min-h-16 list-none items-center justify-between gap-6 py-3 text-lg font-semibold hover:text-pitch [&::-webkit-details-marker]:hidden">
            {question}
            <Icon name="close" className="size-5 rotate-45 transition-transform group-open:rotate-0 motion-reduce:transition-none" />
          </summary>
          <p className="max-w-prose pb-5 text-muted">{answer}</p>
        </details>
      ))}
    </div>
  );
}
