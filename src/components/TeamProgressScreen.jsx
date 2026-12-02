import { Award, CheckCircle2, Clock, Info, ShieldCheck, TrendingUp } from 'lucide-react';
import { DEPARTMENTS } from '../data/demoData';

function getMilestoneBadge(pct) {
  if (pct >= 80) return { label: 'Leading', classes: 'bg-emerald-100 text-emerald-800' };
  if (pct >= 60) return { label: 'Strong momentum', classes: 'bg-neutral-900 text-white' };
  return { label: 'In progress', classes: 'bg-amber-100 text-amber-800' };
}

export default function TeamProgressScreen({ roster, onGoToVerify }) {
  const totalCount = roster.length;
  const verifiedCount = roster.filter((r) => r.verification_status === 'Verified').length;
  const pendingCount = totalCount - verifiedCount;
  const overallPct = totalCount > 0 ? Math.round((verifiedCount / totalCount) * 100) : 0;

  const departmentStats = DEPARTMENTS.map((dept) => {
    const members = roster.filter((r) => r.department === dept);
    const verified = members.filter((r) => r.verification_status === 'Verified').length;
    const pending = members.length - verified;
    const pct = members.length > 0 ? Math.round((verified / members.length) * 100) : 0;
    return {
      department: dept,
      total: members.length,
      verified,
      pending,
      pct,
    };
  }).sort((a, b) => b.pct - a.pct || b.verified - a.verified);

  return (
    <div className="space-y-5">
      {/* Clear Demo Data Notice */}
      <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900 sm:text-sm">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
        <div>
          <span className="font-bold">Sample / Demo Data Only:</span> These statistics reflect
          fictional prototype records stored in your browser. No real company or individual
          employee data is published here.
        </div>
      </div>

      {/* Aggregate Completion KPIs */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
              Team Verification Progress
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Aggregate renewal readiness before the 1 April Nova roster deadline.
            </p>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
            Demo Statistics
          </span>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-neutral-200 bg-neutral-100 p-3.5 text-center">
            <p className="text-2xl font-bold text-neutral-900 sm:text-3xl">{overallPct}%</p>
            <p className="mt-1 text-xs font-semibold text-neutral-700">Overall Demo</p>
          </div>
          <div className="rounded-xl border border-emerald-100 bg-emerald-50/70 p-3.5 text-center">
            <div className="flex items-center justify-center gap-1">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              <p className="text-2xl font-bold text-emerald-700 sm:text-3xl">{verifiedCount}</p>
            </div>
            <p className="mt-1 text-xs font-semibold text-emerald-900">Verified</p>
          </div>
          <div className="rounded-xl border border-amber-100 bg-amber-50/70 p-3.5 text-center">
            <div className="flex items-center justify-center gap-1">
              <Clock className="h-4 w-4 text-amber-600" aria-hidden="true" />
              <p className="text-2xl font-bold text-amber-700 sm:text-3xl">{pendingCount}</p>
            </div>
            <p className="mt-1 text-xs font-semibold text-amber-900">Pending</p>
          </div>
        </div>

        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-slate-600">
            <span>Org-wide completion (Demo roster of {totalCount})</span>
            <span>{overallPct}% complete</span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-neutral-900 transition-all duration-300"
              style={{ width: `${overallPct}%` }}
            />
          </div>
        </div>
      </section>

      {/* Department-wise Progress Bars */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-neutral-900" aria-hidden="true" />
            <h2 className="text-base font-bold text-slate-900 sm:text-lg">
              Department Progress (Aggregate)
            </h2>
          </div>
          <span className="text-xs font-medium text-slate-500">Demo Data</span>
        </div>

        <div className="space-y-4">
          {departmentStats.map((item) => (
            <div key={item.department}>
              <div className="mb-1.5 flex items-center justify-between gap-2 text-sm">
                <span className="font-semibold text-slate-800">{item.department}</span>
                <span className="text-xs font-medium text-slate-600">
                  {item.verified}/{item.total} verified ({item.pct}%)
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    item.pct >= 75
                      ? 'bg-emerald-500'
                      : item.pct >= 50
                        ? 'bg-neutral-900'
                        : 'bg-amber-500'
                  }`}
                  style={{ width: `${item.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Friendly Non-Shaming Team Leaderboard */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-1 flex items-center gap-2">
          <Award className="h-5 w-5 text-amber-500" aria-hidden="true" />
          <h2 className="text-base font-bold text-slate-900 sm:text-lg">
            Friendly Team Leaderboard (Demo)
          </h2>
        </div>
        <p className="mb-4 text-xs text-slate-500">
          Aggregate team rankings only — individual employee names and pending statuses are never
          shared publicly.
        </p>

        <ol className="space-y-2.5">
          {departmentStats.map((item, idx) => {
            const badge = getMilestoneBadge(item.pct);
            return (
              <li
                key={item.department}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      idx === 0
                        ? 'bg-amber-100 text-amber-800'
                        : idx === 1
                          ? 'bg-slate-200 text-slate-800'
                          : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    #{idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-900">{item.department}</p>
                    <p className="text-xs text-slate-500">
                      {item.verified} of {item.total} team members verified
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <span className={`hidden rounded-full px-2.5 py-0.5 text-[11px] font-semibold sm:inline-flex ${badge.classes}`}>
                    {badge.label}
                  </span>
                  <span className="font-mono text-sm font-bold text-slate-900">{item.pct}%</span>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-5 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={onGoToVerify}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-neutral-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-neutral-800"
          >
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Help your team reach 100% — Check my details</span>
          </button>
        </div>
      </section>
    </div>
  );
}
