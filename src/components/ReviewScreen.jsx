import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  Home,
  Pencil,
  ShieldCheck,
  Users,
} from 'lucide-react';
import StepIndicator from './StepIndicator';

export default function ReviewScreen({
  draft,
  roster,
  onEditPersonal,
  onEditDependents,
  onConfirmSubmit,
  confirmedResult,
  onReturnHome,
  onViewTeamProgress,
  onOpenAdmin,
}) {
  const [isConfirmedChecked, setIsConfirmedChecked] = useState(false);
  const [confirmError, setConfirmError] = useState('');

  if (confirmedResult) {
    const totalCount = roster.length;
    const verifiedCount = roster.filter((r) => r.verification_status === 'Verified').length;
    const pct = totalCount > 0 ? Math.round((verifiedCount / totalCount) * 100) : 0;

    return (
      <div className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col items-center text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
          </span>

          <span className="mt-3 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
            Demo Verification Saved Locally
          </span>

          <h1 className="mt-3 text-2xl font-bold text-slate-900">
            Your details are verified for 1 April
          </h1>
          <p className="mt-2 max-w-md text-sm text-slate-600">
            Your dummy employee and dependent record ({confirmedResult.dependents.length} dependent
            {confirmedResult.dependents.length === 1 ? '' : 's'}) has been saved in browser
            LocalStorage and updated in the HR Admin export.
          </p>

          <div className="mt-5 w-full max-w-md rounded-xl border border-slate-200 bg-slate-50 p-4 text-left">
            <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
              <span>Demo Reference Number</span>
              <span className="rounded bg-slate-200/70 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700">
                DEMO
              </span>
            </div>
            <p className="mt-1 font-mono text-lg font-bold text-slate-900">
              {confirmedResult.reference_number}
            </p>
            <p className="mt-2 text-xs text-slate-600">
              Verified at:{' '}
              <span className="font-mono text-slate-800">
                {new Date(confirmedResult.verified_at).toLocaleString()}
              </span>
            </p>
            <p className="mt-1 text-xs text-emerald-700 font-medium">
              Demo team completion is now {pct}% ({verifiedCount} of {totalCount} verified).
            </p>
          </div>

          <div className="mt-6 grid w-full max-w-md grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={onViewTeamProgress}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-neutral-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-neutral-800"
            >
              <Users className="h-4 w-4" aria-hidden="true" />
              <span>View Team Progress</span>
            </button>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <ClipboardList className="h-4 w-4" aria-hidden="true" />
              <span>Open HR Admin & CSV</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onReturnHome}
            className="mt-3 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>Back to Employee Home</span>
          </button>
        </div>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isConfirmedChecked) {
      setConfirmError('Please tick the confirmation checkbox above before submitting.');
      return;
    }
    setConfirmError('');
    onConfirmSubmit();
  };

  return (
    <div>
      <StepIndicator currentStep={3} />

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
      >
        <div>
          <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
            Review and confirm your details
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Double-check every name and date of birth below. Use Edit to fix anything before
            confirming.
          </p>
        </div>

        {/* Personal Details Summary */}
        <section className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-slate-900">Personal Details</h2>
            <button
              type="button"
              onClick={onEditPersonal}
              className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Edit</span>
            </button>
          </div>

          <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs font-medium text-slate-500">Dummy Employee ID</dt>
              <dd className="mt-0.5 font-mono font-semibold text-slate-900">{draft.employee_id}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Full Name</dt>
              <dd className="mt-0.5 font-semibold text-slate-900">{draft.employee_name}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Date of Birth</dt>
              <dd className="mt-0.5 font-mono text-slate-900">{draft.employee_dob}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Demo Contact Number</dt>
              <dd className="mt-0.5 font-mono text-slate-900">{draft.contact_number}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Team / Department</dt>
              <dd className="mt-0.5 text-slate-900">{draft.department}</dd>
            </div>
          </dl>
        </section>

        {/* Dependents Summary */}
        <section className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-slate-900">
              Covered Dependents ({draft.dependents.length})
            </h2>
            <button
              type="button"
              onClick={onEditDependents}
              className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Edit</span>
            </button>
          </div>

          {draft.dependents.length === 0 ? (
            <p className="text-sm text-slate-600">
              No dependents added — self-only coverage ({draft.employee_name}).
            </p>
          ) : (
            <ul className="divide-y divide-slate-200">
              {draft.dependents.map((dep) => (
                <li key={dep.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5 first:pt-0 last:pb-0">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{dep.dependent_name}</p>
                    <p className="text-xs text-slate-500">{dep.relationship}</p>
                  </div>
                  <span className="font-mono text-xs font-medium text-slate-700">
                    DOB: {dep.dependent_dob}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Explicit Confirmation Checkbox */}
        <div className="rounded-xl border border-neutral-300 bg-neutral-100/70 p-4">
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={isConfirmedChecked}
              onChange={(e) => {
                setIsConfirmedChecked(e.target.checked);
                if (e.target.checked) setConfirmError('');
              }}
              className="mt-1 h-5 w-5 shrink-0 rounded border-slate-300 accent-neutral-900 focus:ring-neutral-900"
            />
            <span className="text-sm leading-relaxed text-slate-800">
              <strong>I confirm</strong> that the dummy personal and dependent details above are
              accurate for the 1 April renewal demo. (This is a prototype — no real insurance data is
              transmitted.)
            </span>
          </label>

          {confirmError && (
            <div role="alert" className="mt-2.5 flex items-center gap-1.5 text-xs font-semibold text-rose-600">
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{confirmError}</span>
            </div>
          )}
        </div>

        {/* Navigation & Submit */}
        <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-between">
          <button
            type="button"
            onClick={onEditDependents}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Dependents</span>
          </button>

          <button
            type="submit"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
          >
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            <span>Confirm & Submit Verification</span>
          </button>
        </div>
      </form>
    </div>
  );
}
