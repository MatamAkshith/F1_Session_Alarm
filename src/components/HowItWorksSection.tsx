import type { HowItWorksStep } from '../types/f1';

interface HowItWorksSectionProps {
  steps: HowItWorksStep[];
}

function StepDiagram({ diagramId }: { diagramId: HowItWorksStep['diagramId'] }) {
  if (diagramId === 'sync') {
    return (
      <svg viewBox="0 0 180 80" className="w-full h-full" fill="none" aria-hidden="true">
        <rect
          x="16"
          y="16"
          width="148"
          height="48"
          rx="4"
          stroke="#303032"
          strokeWidth="1.5"
        />
        <line x1="28" y1="32" x2="108" y2="32" stroke="#F2F0F3" strokeWidth="2" />
        <line x1="28" y1="44" x2="84" y2="44" stroke="#777779" strokeWidth="2" />
        <circle cx="144" cy="40" r="8" stroke="#22C55E" strokeWidth="2" />
        <path
          d="M140 40L143 43L148 37"
          stroke="#22C55E"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (diagramId === 'reminder') {
    return (
      <svg viewBox="0 0 180 80" className="w-full h-full" fill="none" aria-hidden="true">
        <circle cx="90" cy="40" r="26" stroke="#303032" strokeWidth="2" />
        <path
          d="M90 14A26 26 0 0 1 116 40"
          stroke="#E10600"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <line
          x1="90"
          y1="40"
          x2="104"
          y2="28"
          stroke="#F2F0F3"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="90" cy="40" r="3" fill="#F2F0F3" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 180 80" className="w-full h-full" fill="none" aria-hidden="true">
      <rect
        x="44"
        y="18"
        width="92"
        height="44"
        rx="6"
        stroke="#F2F0F3"
        strokeWidth="1.5"
      />
      <rect
        x="52"
        y="25"
        width="76"
        height="30"
        rx="2"
        fill="#1B1C1E"
        stroke="#303032"
        strokeWidth="1"
      />
      <line x1="60" y1="36" x2="102" y2="36" stroke="#F2F0F3" strokeWidth="2.5" />
      <line x1="60" y1="45" x2="118" y2="45" stroke="#E10600" strokeWidth="2" />
      <path
        d="M28 32C24 36 24 44 28 48M152 32C156 36 156 44 152 48"
        stroke="#E10600"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HowItWorksSection({ steps }: HowItWorksSectionProps) {
  return (
    <section id="how-it-works" className="border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl py-section-sm md:py-section flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs max-w-2xl">
          <span className="font-mono text-label-lg uppercase text-accent-text">
            HOW IT WORKS
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Three steps from pit-wall schedule to desk alert.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {steps.map((step) => (
            <article
              key={step.stepNumber}
              className="flex flex-col bg-surface-container border border-outline-variant rounded-md p-gutter-lg gap-gutter-md"
            >
              <div className="h-32 bg-surface-container-lowest border border-outline-variant rounded p-gutter-md flex items-center justify-center">
                <StepDiagram diagramId={step.diagramId} />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-label-sm uppercase text-accent-text">
                  {step.stepNumber}
                </span>
                <h3 className="font-headline text-headline-md text-on-surface">
                  {step.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {step.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
