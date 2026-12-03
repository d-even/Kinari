import { motion, useReducedMotion } from 'framer-motion';

/**
 * Vertical timeline. Steps alternate left/right on desktop and stack
 * along a single line on mobile.
 * steps: [{ title, text, icon: LucideIcon }]
 */
export default function Timeline({ steps }) {
  const reduce = useReducedMotion();

  return (
    <ol className="relative mx-auto max-w-5xl">
      <span
        className="absolute bottom-0 left-6 top-0 w-px bg-gradient-to-b from-gold/0 via-gold to-gold/0 md:left-1/2 md:-translate-x-1/2"
        aria-hidden="true"
      />
      {steps.map((step, i) => {
        const Icon = step.icon;
        const left = i % 2 === 0;
        return (
          <motion.li
            key={step.title}
            className="relative mb-10 grid grid-cols-[3rem_1fr] gap-5 last:mb-0 md:grid-cols-[1fr_4rem_1fr] md:gap-8"
            initial={reduce ? false : { opacity: 0, x: left ? -40 : 40 }}
            whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '0px 0px -80px 0px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className={`hidden md:block ${left ? 'md:col-start-1' : 'md:col-start-3'} md:row-start-1`}
            >
              <StepCard step={step} index={i} alignRight={left} />
            </div>
            <div className="relative z-10 col-start-1 row-start-1 flex justify-center md:col-start-2">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold bg-cream text-maroon shadow-soft md:h-16 md:w-16">
                <Icon className="h-5 w-5 md:h-6 md:w-6" strokeWidth={1.6} aria-hidden="true" />
              </span>
            </div>
            <div className="col-start-2 row-start-1 md:hidden">
              <StepCard step={step} index={i} />
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}

function StepCard({ step, index, alignRight = false }) {
  return (
    <div
      className={`lift rounded-3xl border border-gold/50 bg-white/70 p-6 ${alignRight ? 'md:text-right' : ''}`}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-text">
        Step {String(index + 1).padStart(2, '0')}
      </p>
      <h3 className="mt-2 text-xl md:text-2xl">{step.title}</h3>
      <p className="mt-2 text-ink-muted">{step.text}</p>
    </div>
  );
}
