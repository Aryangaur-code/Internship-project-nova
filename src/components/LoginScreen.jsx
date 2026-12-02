import { useState } from 'react';
import { AlertCircle, ArrowRight, KeyRound, Lock, Shield, Sparkles } from 'lucide-react';
import { validateLoginCredentials } from '../utils/validation';

const DEMO_LOGIN_SAMPLE = {
  employee_id: 'DEMO1004',
  employee_name: 'Aryan Gaur',
  employee_dob: '1999-06-25',
  contact_number: '0000001004',
};

export default function LoginScreen({ roster, onLoginSuccess }) {
  const [values, setValues] = useState({
    employee_id: '',
    employee_name: '',
    employee_dob: '',
    contact_number: '',
  });
  const [errors, setErrors] = useState({});

  const handleFieldChange = (field, nextValue) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field] || errors.form) {
      setErrors((prev) => ({ ...prev, [field]: undefined, form: undefined }));
    }
  };

  const handleFillDemo = () => {
    setValues(DEMO_LOGIN_SAMPLE);
    setErrors({});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { errors: validationErrors, matchedEmployee } = validateLoginCredentials(
      values,
      roster
    );
    setErrors(validationErrors);
    if (!matchedEmployee) {
      return;
    }
    onLoginSuccess(matchedEmployee);
  };

  return (
    <div className="mx-auto max-w-md space-y-5 py-2 sm:py-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="mb-4 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-900 px-3 py-1 text-xs font-semibold text-white">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            Employee Sign In
          </span>
          <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
            Demo Only
          </span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Sign in to verify your details
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
          Enter the associated demo employee details on file to access your 1 April health coverage
          verification.
        </p>

        {errors.form && (
          <div
            role="alert"
            className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-xs font-medium text-rose-800 sm:text-sm"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" aria-hidden="true" />
            <span>{errors.form}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          {/* Dummy Employee ID */}
          <div>
            <label htmlFor="login_employee_id" className="block text-sm font-semibold text-slate-800">
              Dummy Employee ID <span className="text-rose-600">*</span>
            </label>
            <input
              id="login_employee_id"
              name="employee_id"
              type="text"
              value={values.employee_id}
              onChange={(e) => handleFieldChange('employee_id', e.target.value)}
              placeholder="e.g., DEMO1004"
              aria-invalid={Boolean(errors.employee_id)}
              className={`mt-1.5 block min-h-[44px] w-full rounded-xl border px-3.5 py-2.5 text-base text-slate-900 shadow-2xs transition focus:outline-none focus:ring-2 ${
                errors.employee_id
                  ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-rose-500/20'
                  : 'border-slate-300 bg-white focus:border-neutral-900 focus:ring-neutral-900/15'
              }`}
            />
            {errors.employee_id && (
              <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                {errors.employee_id}
              </p>
            )}
          </div>

          {/* Full Name */}
          <div>
            <label htmlFor="login_employee_name" className="block text-sm font-semibold text-slate-800">
              Full Name <span className="text-rose-600">*</span>
            </label>
            <input
              id="login_employee_name"
              name="employee_name"
              type="text"
              autoComplete="name"
              value={values.employee_name}
              onChange={(e) => handleFieldChange('employee_name', e.target.value)}
              placeholder="e.g., Aryan Gaur"
              aria-invalid={Boolean(errors.employee_name)}
              className={`mt-1.5 block min-h-[44px] w-full rounded-xl border px-3.5 py-2.5 text-base text-slate-900 shadow-2xs transition focus:outline-none focus:ring-2 ${
                errors.employee_name
                  ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-rose-500/20'
                  : 'border-slate-300 bg-white focus:border-neutral-900 focus:ring-neutral-900/15'
              }`}
            />
            {errors.employee_name && (
              <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                {errors.employee_name}
              </p>
            )}
          </div>

          {/* Date of Birth */}
          <div>
            <label htmlFor="login_employee_dob" className="block text-sm font-semibold text-slate-800">
              Date of Birth <span className="text-rose-600">*</span>
            </label>
            <input
              id="login_employee_dob"
              name="employee_dob"
              type="date"
              value={values.employee_dob}
              onChange={(e) => handleFieldChange('employee_dob', e.target.value)}
              aria-invalid={Boolean(errors.employee_dob)}
              className={`mt-1.5 block min-h-[44px] w-full rounded-xl border px-3.5 py-2.5 text-base text-slate-900 shadow-2xs transition focus:outline-none focus:ring-2 ${
                errors.employee_dob
                  ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-rose-500/20'
                  : 'border-slate-300 bg-white focus:border-neutral-900 focus:ring-neutral-900/15'
              }`}
            />
            {errors.employee_dob && (
              <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                {errors.employee_dob}
              </p>
            )}
          </div>

          {/* Demo Contact Number */}
          <div>
            <label htmlFor="login_contact_number" className="block text-sm font-semibold text-slate-800">
              Demo Contact Number <span className="text-rose-600">*</span>
            </label>
            <input
              id="login_contact_number"
              name="contact_number"
              type="tel"
              inputMode="numeric"
              value={values.contact_number}
              onChange={(e) => handleFieldChange('contact_number', e.target.value)}
              placeholder="e.g., 0000001004"
              aria-invalid={Boolean(errors.contact_number)}
              className={`mt-1.5 block min-h-[44px] w-full rounded-xl border px-3.5 py-2.5 text-base text-slate-900 shadow-2xs transition focus:outline-none focus:ring-2 ${
                errors.contact_number
                  ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-rose-500/20'
                  : 'border-slate-300 bg-white focus:border-neutral-900 focus:ring-neutral-900/15'
              }`}
            />
            {errors.contact_number && (
              <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                {errors.contact_number}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="mt-2 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-neutral-900 px-5 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-neutral-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
          >
            <span>Sign in to Portal</span>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </form>

        {/* Demo Credential Shortcut */}
        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <KeyRound className="h-3.5 w-3.5 text-neutral-900" aria-hidden="true" />
              <span>Sample Demo Login (Testing)</span>
            </div>
            <button
              type="button"
              onClick={handleFillDemo}
              className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-neutral-300 bg-white px-2.5 py-1 text-xs font-semibold text-neutral-900 transition hover:bg-neutral-100"
            >
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              <span>Fill Demo Credentials</span>
            </button>
          </div>
          <p className="mt-2 font-mono text-[11px] leading-relaxed text-slate-600">
            ID: DEMO1004 • Name: Aryan Gaur • DOB: 1999-06-25 • Contact: 0000001004
          </p>
        </div>
      </section>

      {/* Privacy Notice */}
      <div className="flex items-start gap-2.5 rounded-2xl border border-slate-200 bg-slate-100/70 p-4 text-xs text-slate-600">
        <Shield className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
        <p>
          <strong>Prototype Notice:</strong> Simulated login verifies against fictional dummy
          records only. Do not enter real employee credentials, personal data, or health history.
        </p>
      </div>
    </div>
  );
}
