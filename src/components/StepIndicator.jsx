const STEPS = [
  { number: 1, label: 'Personal' },
  { number: 2, label: 'Dependents' },
  { number: 3, label: 'Review' },
];

export default function StepIndicator({ currentStep }) {
  const progressPercent = Math.round((currentStep / STEPS.length) * 100);

  return (
    <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-neutral-900">
          Step {currentStep} of {STEPS.length}
        </span>
        <span className="text-xs font-medium text-slate-500">
          {STEPS[currentStep - 1]?.label} Details
        </span>
      </div>

      <div
        className="h-2 w-full overflow-hidden rounded-full bg-slate-100"
        role="progressbar"
        aria-valuenow={currentStep}
        aria-valuemin={1}
        aria-valuemax={STEPS.length}
        aria-label={`Verification step ${currentStep} of ${STEPS.length}`}
      >
        <div
          className="h-full rounded-full bg-neutral-900 transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {STEPS.map((step) => {
          const isCompleted = step.number < currentStep;
          const isCurrent = step.number === currentStep;
          return (
            <div
              key={step.number}
              className={`flex items-center gap-1.5 text-xs font-medium ${
                isCurrent
                  ? 'text-neutral-900 font-semibold'
                  : isCompleted
                    ? 'text-emerald-700'
                    : 'text-slate-400'
              }`}
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                  isCurrent
                    ? 'bg-neutral-900 text-white'
                    : isCompleted
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-slate-100 text-slate-500'
                }`}
              >
                {isCompleted ? '✓' : step.number}
              </span>
              <span className="truncate">{step.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
