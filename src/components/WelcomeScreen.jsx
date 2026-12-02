import { ArrowRight, Calendar, CheckCircle2, Clock, Shield, Users } from 'lucide-react';
import { maskEmployeeId } from '../data/demoData';

export default function WelcomeScreen({
  employee,
  roster,
  onStartVerification,
  onSwitchEmployee,
  onViewTeamProgress,
}) {
  const totalCount = roster.length;
  const verifiedCount = roster.filter((r) => r.verification_status === 'Verified').length;
  const teamCompletionPct = totalCount > 0 ? Math.round((verifiedCount / totalCount) * 100) : 0;

  const deptMembers = roster.filter((r) => r.department === employee.department);
  const deptVerified = deptMembers.filter((r) => r.verification_status === 'Verified').length;
  const deptPct = deptMembers.length > 0 ? Math.round((deptVerified / deptMembers.length) * 100) : 0;

  const isAlreadyVerified = employee.verification_status === 'Verified';

  return (
    <div className="space-y-5">
      {/* Main Welcome Card */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-900 px-3 py-1 text-xs font-semibold text-white">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            Renewal Deadline: 1 April
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            ~2 minutes • 3 quick steps
          </span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Your health coverage starts 1 April – check your details
        </h1>

        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
          Confirm your name, date of birth, contact number, and any spouse or child dependents so
          HR can send an accurate roster to Nova without renewal delays.
        </p>

        {/* Simulated Employee Identity Card */}
        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Simulated Employee Session (Demo Data)
              </p>
              <p className="mt-1 text-base font-bold text-slate-900">{employee.employee_name}</p>
              <p className="mt-0.5 text-sm text-slate-600">
                ID: <span className="font-mono font-medium text-slate-800">{maskEmployeeId(employee.employee_id)}</span>
                <span className="mx-2 text-slate-300">•</span>
                {employee.department} Team
              </p>
            </div>

            {isAlreadyVerified ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Verified
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                Action needed
              </span>
            )}
          </div>

          {isAlreadyVerified && employee.reference_number && (
            <p className="mt-2.5 border-t border-slate-200 pt-2.5 text-xs text-emerald-700">
              Verified in this browser • Demo Ref:{' '}
              <span className="font-mono font-semibold">{employee.reference_number}</span>
            </p>
          )}
        </div>

        {/* Simple Progress Indicator */}
        <div className="mt-5">
          <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-slate-600">
            <span>Verification checklist</span>
            <span>{isAlreadyVerified ? '3 of 3 steps complete' : 'Step 0 of 3 • Ready to start'}</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {['1. Personal info', '2. Dependents', '3. Confirm'].map((label) => (
              <div
                key={label}
                className={`rounded-lg border px-2.5 py-2 text-center text-xs font-medium ${
                  isAlreadyVerified
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'border-slate-200 bg-white text-slate-600'
                }`}
              >
                {label}
              </div>
            ))}
          </div>
        </div>

        {/* Primary CTA */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onStartVerification}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-neutral-900 px-5 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-neutral-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 sm:w-auto sm:flex-1"
          >
            <span>{isAlreadyVerified ? 'Verify my details again' : 'Verify my details'}</span>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Social Proof / Team Completion Banner */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-neutral-900" aria-hidden="true" />
            <h2 className="text-sm font-bold text-slate-900">
              {teamCompletionPct}% of the demo team has verified
            </h2>
          </div>
          <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
            Demo Data
          </span>
        </div>

        <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all duration-300"
            style={{ width: `${teamCompletionPct}%` }}
          />
        </div>

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
          <span>
            {verifiedCount} of {totalCount} demo employees verified • {employee.department}: {deptPct}%
          </span>
          <button
            type="button"
            onClick={onViewTeamProgress}
            className="font-semibold text-neutral-900 hover:text-neutral-700 hover:underline"
          >
            See team progress →
          </button>
        </div>
      </section>

      {/* Privacy Guardrail & Demo Session Switcher */}
      <section className="rounded-2xl border border-slate-200 bg-slate-100/70 p-4 text-xs text-slate-600">
        <div className="flex items-start gap-2.5">
          <Shield className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
          <div className="space-y-1">
            <p className="font-semibold text-slate-700">
              Prototype Notice & Privacy Guardrail
            </p>
            <p>
              This is a demo prototype using fictional dummy records and browser LocalStorage — not a
              live insurance channel. No medical history, diagnoses, or treatment details are
              collected, and individual employee records are kept private from peer screens.
            </p>
          </div>
        </div>

        <div className="mt-3 flex flex-col gap-2 border-t border-slate-200 pt-3 sm:flex-row sm:items-center sm:justify-between">
          <label htmlFor="demo-session-select" className="font-semibold text-slate-700">
            Test another simulated session (Demo only):
          </label>
          <select
            id="demo-session-select"
            value={employee.employee_id}
            onChange={(e) => onSwitchEmployee(e.target.value)}
            className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 focus:border-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900/15"
          >
            {roster.map((item) => (
              <option key={item.employee_id} value={item.employee_id}>
                {item.employee_id} ({item.verification_status} • {item.department})
              </option>
            ))}
          </select>
        </div>
      </section>
    </div>
  );
}
