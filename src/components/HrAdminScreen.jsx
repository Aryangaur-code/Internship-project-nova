import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Download,
  FileSpreadsheet,
  Info,
  RotateCcw,
  Search,
} from 'lucide-react';
import { buildCsvRows, CSV_HEADERS, downloadRosterCsv } from '../utils/csvExport';

const STATUS_FILTERS = ['All', 'Verified', 'Pending'];

export default function HrAdminScreen({ roster, onResetDemoData }) {
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [downloadNotice, setDownloadNotice] = useState('');
  const [showSchemaPreview, setShowSchemaPreview] = useState(false);

  const verifiedCount = roster.filter((r) => r.verification_status === 'Verified').length;
  const pendingCount = roster.length - verifiedCount;

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return roster.filter((emp) => {
      const matchesStatus =
        statusFilter === 'All' || emp.verification_status === statusFilter;
      if (!matchesStatus) return false;
      if (!q) return true;
      return (
        emp.employee_id.toLowerCase().includes(q) ||
        emp.employee_name.toLowerCase().includes(q) ||
        emp.department.toLowerCase().includes(q)
      );
    });
  }, [roster, statusFilter, searchQuery]);

  const csvRowCount = useMemo(() => buildCsvRows(filteredRecords).length, [filteredRecords]);
  const fullCsvRowCount = useMemo(() => buildCsvRows(roster).length, [roster]);

  const handleDownloadCsv = (recordsToExport, suffixLabel) => {
    const filename =
      statusFilter === 'All'
        ? 'nova_corrected_roster_demo.csv'
        : `nova_corrected_roster_${statusFilter.toLowerCase()}_demo.csv`;
    downloadRosterCsv(recordsToExport, filename);
    const exportedRows = buildCsvRows(recordsToExport).length;
    setDownloadNotice(
      `Downloaded ${filename} (${exportedRows} covered-person rows across ${recordsToExport.length} ${suffixLabel} demo employees).`
    );
  };

  return (
    <div className="space-y-5">
      {/* HR Admin Header & Export Controls */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
                HR Admin View & CSV Export
              </h1>
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                Demo Records Only
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-600">
              Review dummy verification statuses and export a clean one-row-per-covered-person CSV
              for Nova.
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() =>
                handleDownloadCsv(
                  filteredRecords,
                  statusFilter === 'All' ? 'total' : statusFilter.toLowerCase()
                )
              }
              disabled={filteredRecords.length === 0}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-neutral-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download corrected CSV</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onResetDemoData();
                setDownloadNotice('Demo LocalStorage data reset to the initial 30 synthetic records.');
              }}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Demo Data</span>
            </button>
          </div>
        </div>

        {/* Summary Metrics */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
            <p className="text-xs font-medium text-slate-500">Demo Employees</p>
            <p className="mt-0.5 text-xl font-bold text-slate-900">{roster.length}</p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3">
            <p className="text-xs font-medium text-emerald-800">Verified</p>
            <p className="mt-0.5 text-xl font-bold text-emerald-700">{verifiedCount}</p>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3">
            <p className="text-xs font-medium text-amber-800">Pending</p>
            <p className="mt-0.5 text-xl font-bold text-amber-700">{pendingCount}</p>
          </div>
          <div className="rounded-xl border border-neutral-300 bg-neutral-100 p-3">
            <p className="text-xs font-medium text-neutral-700">Covered Rows (CSV)</p>
            <p className="mt-0.5 text-xl font-bold text-neutral-900">{fullCsvRowCount}</p>
          </div>
        </div>

        {downloadNotice && (
          <div
            role="status"
            className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-medium text-emerald-900 sm:text-sm"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
            <span>{downloadNotice}</span>
          </div>
        )}

        {/* CSV Structure Toggle */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5 text-xs text-slate-600">
          <span className="flex items-center gap-1.5">
            <FileSpreadsheet className="h-4 w-4 text-slate-500" aria-hidden="true" />
            Export includes {csvRowCount} row{csvRowCount === 1 ? '' : 's'} for current filter (1 row
            per covered person, Excel-safe UTF-8 CSV).
          </span>
          <button
            type="button"
            onClick={() => setShowSchemaPreview((prev) => !prev)}
            className="font-semibold text-neutral-900 hover:underline"
          >
            {showSchemaPreview ? 'Hide CSV columns' : 'View CSV columns'}
          </button>
        </div>

        {showSchemaPreview && (
          <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
            <p className="mb-1.5 text-xs font-semibold text-slate-700">
              Clean CSV Header Columns (No decorative rows):
            </p>
            <div className="flex flex-wrap gap-1.5">
              {CSV_HEADERS.map((col) => (
                <code
                  key={col}
                  className="rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] text-slate-800"
                >
                  {col}
                </code>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Filter & Search Bar + Records */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="inline-flex rounded-xl bg-slate-100 p-1" role="group" aria-label="Filter verification status">
            {STATUS_FILTERS.map((filter) => {
              const active = statusFilter === filter;
              const count =
                filter === 'All'
                  ? roster.length
                  : filter === 'Verified'
                    ? verifiedCount
                    : pendingCount;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setStatusFilter(filter)}
                  aria-pressed={active}
                  className={`min-h-[38px] flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition sm:flex-none sm:text-sm ${
                    active
                      ? 'bg-neutral-900 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {filter} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search ID, name, team..."
              aria-label="Search demo employee records"
              className="min-h-[40px] w-full rounded-xl border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900/15"
            />
          </div>
        </div>

        {/* Mobile Card View */}
        <div className="mt-4 space-y-3 md:hidden">
          {filteredRecords.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
              No demo records match the current filter.
            </div>
          ) : (
            filteredRecords.map((emp) => {
              const isVerified = emp.verification_status === 'Verified';
              return (
                <article
                  key={emp.employee_id}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-mono text-xs font-semibold text-slate-500">
                        {emp.employee_id} • {emp.department}
                      </p>
                      <h2 className="mt-0.5 text-base font-bold text-slate-900">
                        {emp.employee_name}
                      </h2>
                    </div>
                    {isVerified ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Verified
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        Pending
                      </span>
                    )}
                  </div>

                  <dl className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-600">
                    <div>
                      <dt className="text-slate-400">DOB</dt>
                      <dd className="font-mono text-slate-800">{emp.employee_dob}</dd>
                    </div>
                    <div>
                      <dt className="text-slate-400">Contact (Demo)</dt>
                      <dd className="font-mono text-slate-800">{emp.contact_number}</dd>
                    </div>
                    <div>
                      <dt className="text-slate-400">Dependents</dt>
                      <dd className="font-medium text-slate-800">
                        {emp.dependents.length === 0
                          ? 'None (Self)'
                          : `${emp.dependents.length} (${emp.dependents.map((d) => d.dependent_name).join(', ')})`}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-400">Verified At</dt>
                      <dd className="font-mono text-slate-800">
                        {emp.verified_at ? emp.verified_at.slice(0, 10) : '—'}
                      </dd>
                    </div>
                  </dl>
                </article>
              );
            })
          )}
        </div>

        {/* Desktop Table View */}
        <div className="mt-4 hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="py-3 pr-3">Demo ID</th>
                <th className="py-3 px-3">Employee</th>
                <th className="py-3 px-3">Team</th>
                <th className="py-3 px-3">DOB</th>
                <th className="py-3 px-3">Dependents</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 pl-3">Verified At</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-sm text-slate-500">
                    No demo records match the current filter.
                  </td>
                </tr>
              ) : (
                filteredRecords.map((emp) => {
                  const isVerified = emp.verification_status === 'Verified';
                  return (
                    <tr key={emp.employee_id} className="hover:bg-slate-50/80">
                      <td className="py-3 pr-3 font-mono text-xs font-semibold text-slate-700">
                        {emp.employee_id}
                      </td>
                      <td className="py-3 px-3">
                        <p className="font-semibold text-slate-900">{emp.employee_name}</p>
                        <p className="font-mono text-xs text-slate-500">{emp.contact_number}</p>
                      </td>
                      <td className="py-3 px-3 text-slate-700">{emp.department}</td>
                      <td className="py-3 px-3 font-mono text-xs text-slate-700">
                        {emp.employee_dob}
                      </td>
                      <td className="py-3 px-3 text-xs text-slate-700">
                        {emp.dependents.length === 0 ? (
                          <span className="text-slate-400">Self only</span>
                        ) : (
                          <span>
                            {emp.dependents.length}:{' '}
                            {emp.dependents
                              .map((d) => `${d.dependent_name} (${d.relationship})`)
                              .join(', ')}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-3">
                        {isVerified ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Verified
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            Pending
                          </span>
                        )}
                      </td>
                      <td className="py-3 pl-3 font-mono text-xs text-slate-500">
                        {emp.verified_at ? emp.verified_at.slice(0, 16).replace('T', ' ') : '—'}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      <div className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-100/70 p-3.5 text-xs text-slate-600">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
        <span>
          HR Admin view displays fictional demo records only for prototype verification. All edits
          persist locally in browser LocalStorage.
        </span>
      </div>
    </div>
  );
}
