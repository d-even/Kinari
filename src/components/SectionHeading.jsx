import FadeUp from './FadeUp';

/**
 * Eyebrow + heading + optional intro.
 * Pass the title as JSX to italicise a word: <>The Kinari <em>Collection</em></>
 */
export default function SectionHeading({ eyebrow, title, intro, align = 'left', as: Tag = 'h2', className = '' }) {
  const centered = align === 'center';
  return (
    <FadeUp className={`${centered ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}>
      {eyebrow && <p className={`eyebrow mb-4 ${centered ? 'justify-center' : ''}`}>{eyebrow}</p>}
      <Tag className="text-3xl sm:text-4xl md:text-[2.75rem]">{title}</Tag>
      {intro && <p className="mt-4 text-base text-ink-muted md:text-lg">{intro}</p>}
    </FadeUp>
  );
}
