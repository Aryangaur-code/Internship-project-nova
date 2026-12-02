import { useState } from 'react';
import { AlertCircle, ArrowLeft, ArrowRight } from 'lucide-react';
import { DEPARTMENTS } from '../data/demoData';
import { validatePersonalDetails } from '../utils/validation';
import StepIndicator from './StepIndicator';

export default function PersonalDetailsScreen({
  draft,
  existingOtherIds = [],
  onBack,
  onContinue,
}) {
  const [formValues, setFormValues] = useState({
    employee_id: draft.employee_id || '',
    employee_name: draft.employee_name || '',
    employee_dob: draft.employee_dob || '',
    contact_number: draft.contact_number || '',
    department: draft.department || DEPARTMENTS[0],
  });
  const [errors, setErrors] = useState({});
  const [submittedOnce, setSubmittedOnce] = useState(false);

  const handleFieldChange = (field, value) => {
    const updated = { ...formValues, [field]: value };
    setFormValues(updated);
    if (submittedOnce || errors[field]) {
      const nextErrors = validatePersonalDetails(updated, existingOtherIds);
      setErrors((prev) => ({
        ...prev,
        [field]: nextErrors[field],
      }));
    }
  };

  const handleBlur = (field) => {
    const nextErrors = validatePersonalDetails(formValues, existingOtherIds);
    if (nextErrors[field]) {
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedOnce(true);
    const validationErrors = validatePersonalDetails(formValues, existingOtherIds);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    onContinue({
      ...draft,
      employee_id: formValues.employee_id.trim(),
      employee_name: formValues.employee_name.trim(),
      employee_dob: formValues.employee_dob.trim(),
      contact_number: formValues.contact_number.replace(/[\s-]/g, '').trim(),
      department: formValues.department,
    });
  };

  const hasErrors = Object.values(errors).some(Boolean);

  return (
    <div>
      <StepIndicator currentStep={1} />

      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
      >
        <div className="mb-5">
          <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
            Check your personal details
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Update any typos in your dummy roster record before moving to dependents.
          </p>
        </div>

        {submittedOnce && hasErrors && (
          <div
            role="alert"
            className="mb-5 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-800"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" aria-hidden="true" />
            <span>Please fix the highlighted fields below before continuing.</span>
          </div>
        )}

        <div className="space-y-4">
          {/* Dummy Employee ID */}
          <div>
            <label htmlFor="employee_id" className="block text-sm font-semibold text-slate-800">
              Dummy Employee ID <span className="text-rose-600">*</span>
            </label>
            <input
              id="employee_id"
              name="employee_id"
              type="text"
              value={formValues.employee_id}
              onChange={(e) => handleFieldChange('employee_id', e.target.value)}
              onBlur={() => handleBlur('employee_id')}
              placeholder="e.g., DEMO1004"
              aria-invalid={Boolean(errors.employee_id)}
              aria-describedby={errors.employee_id ? 'employee_id_error' : 'employee_id_hint'}
              className={`mt-1.5 block min-h-[44px] w-full rounded-xl border px-3.5 py-2.5 text-base text-slate-900 shadow-2xs transition focus:outline-none focus:ring-2 ${
                errors.employee_id
                  ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-rose-500/20'
                  : 'border-slate-300 bg-white focus:border-neutral-900 focus:ring-neutral-900/15'
              }`}
            />
            {errors.employee_id ? (
              <p id="employee_id_error" role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
                {errors.employee_id}
              </p>
            ) : (
              <p id="employee_id_hint" className="mt-1 text-xs text-slate-500">
                Use a fictional demo ID (letters, numbers, or hyphens).
              </p>
            )}
          </div>

          {/* Full Name */}
          <div>
            <label htmlFor="employee_name" className="block text-sm font-semibold text-slate-800">
              Full Name <span className="text-rose-600">*</span>
            </label>
            <input
              id="employee_name"
              name="employee_name"
              type="text"
              autoComplete="name"
              value={formValues.employee_name}
              onChange={(e) => handleFieldChange('employee_name', e.target.value)}
              onBlur={() => handleBlur('employee_name')}
              placeholder="e.g., Aryan Gaur"
              aria-invalid={Boolean(errors.employee_name)}
              aria-describedby={errors.employee_name ? 'employee_name_error' : undefined}
              className={`mt-1.5 block min-h-[44px] w-full rounded-xl border px-3.5 py-2.5 text-base text-slate-900 shadow-2xs transition focus:outline-none focus:ring-2 ${
                errors.employee_name
                  ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-rose-500/20'
                  : 'border-slate-300 bg-white focus:border-neutral-900 focus:ring-neutral-900/15'
              }`}
            />
            {errors.employee_name && (
              <p id="employee_name_error" role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
                {errors.employee_name}
              </p>
            )}
          </div>

          {/* Date of Birth + Contact grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="employee_dob" className="block text-sm font-semibold text-slate-800">
                Date of Birth <span className="text-rose-600">*</span>
              </label>
              <input
                id="employee_dob"
                name="employee_dob"
                type="date"
                value={formValues.employee_dob}
                onChange={(e) => handleFieldChange('employee_dob', e.target.value)}
                onBlur={() => handleBlur('employee_dob')}
                aria-invalid={Boolean(errors.employee_dob)}
                aria-describedby={errors.employee_dob ? 'employee_dob_error' : 'employee_dob_hint'}
                className={`mt-1.5 block min-h-[44px] w-full rounded-xl border px-3.5 py-2.5 text-base text-slate-900 shadow-2xs transition focus:outline-none focus:ring-2 ${
                  errors.employee_dob
                    ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-rose-500/20'
                    : 'border-slate-300 bg-white focus:border-neutral-900 focus:ring-neutral-900/15'
                }`}
              />
              {errors.employee_dob ? (
                <p id="employee_dob_error" role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
                  {errors.employee_dob}
                </p>
              ) : (
                <p id="employee_dob_hint" className="mt-1 text-xs text-slate-500">
                  Format: YYYY-MM-DD
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact_number" className="block text-sm font-semibold text-slate-800">
                Demo Contact Number <span className="text-rose-600">*</span>
              </label>
              <input
                id="contact_number"
                name="contact_number"
                type="tel"
                inputMode="numeric"
                value={formValues.contact_number}
                onChange={(e) => handleFieldChange('contact_number', e.target.value)}
                onBlur={() => handleBlur('contact_number')}
                placeholder="e.g., 0000001004"
                aria-invalid={Boolean(errors.contact_number)}
                aria-describedby={errors.contact_number ? 'contact_number_error' : 'contact_number_hint'}
                className={`mt-1.5 block min-h-[44px] w-full rounded-xl border px-3.5 py-2.5 text-base text-slate-900 shadow-2xs transition focus:outline-none focus:ring-2 ${
                  errors.contact_number
                    ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-rose-500/20'
                    : 'border-slate-300 bg-white focus:border-neutral-900 focus:ring-neutral-900/15'
                }`}
              />
              {errors.contact_number ? (
                <p id="contact_number_error" role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
                  {errors.contact_number}
                </p>
              ) : (
                <p id="contact_number_hint" className="mt-1 text-xs text-slate-500">
                  10-digit fictional placeholder number
                </p>
              )}
            </div>
          </div>

          {/* Department */}
          <div>
            <label htmlFor="department" className="block text-sm font-semibold text-slate-800">
              Team / Department
            </label>
            <select
              id="department"
              name="department"
              value={formValues.department}
              onChange={(e) => handleFieldChange('department', e.target.value)}
              className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 shadow-2xs focus:border-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900/15"
            >
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="mt-7 flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-between">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </button>

          <button
            type="submit"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-neutral-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
          >
            <span>Continue to Dependents</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </div>
  );
}
