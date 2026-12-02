import { useState } from 'react';
import { AlertCircle, ArrowLeft, ArrowRight, Pencil, Plus, Trash2, UserPlus, Users } from 'lucide-react';
import { validateDependent } from '../utils/validation';
import StepIndicator from './StepIndicator';

const EMPTY_FORM = {
  dependent_name: '',
  relationship: 'Spouse',
  dependent_dob: '',
};

export default function DependentsScreen({ draft, onBack, onContinue }) {
  const [dependents, setDependents] = useState(draft.dependents || []);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formState, setFormState] = useState(EMPTY_FORM);
  const [formErrors, setFormErrors] = useState({});
  const [unsavedWarning, setUnsavedWarning] = useState('');

  const openAddForm = (preset = null) => {
    setEditingId(null);
    setFormErrors({});
    setUnsavedWarning('');
    if (preset === 'Spouse') {
      setFormState({
        dependent_name: 'Rohan Demo',
        relationship: 'Spouse',
        dependent_dob: '1997-08-15',
      });
    } else if (preset === 'Child') {
      setFormState({
        dependent_name: 'Aarav Demo',
        relationship: 'Child',
        dependent_dob: '2021-05-10',
      });
    } else {
      setFormState(EMPTY_FORM);
    }
    setIsAdding(true);
  };

  const openEditForm = (dep) => {
    setIsAdding(false);
    setFormErrors({});
    setUnsavedWarning('');
    setEditingId(dep.id);
    setFormState({
      dependent_name: dep.dependent_name,
      relationship: dep.relationship,
      dependent_dob: dep.dependent_dob,
    });
  };

  const cancelForm = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormState(EMPTY_FORM);
    setFormErrors({});
    setUnsavedWarning('');
  };

  const handleFieldChange = (field, value) => {
    const updated = { ...formState, [field]: value };
    setFormState(updated);
    if (formErrors[field]) {
      const next = validateDependent(updated);
      setFormErrors((prev) => ({ ...prev, [field]: next[field] }));
    }
  };

  const handleSaveDependent = (e) => {
    e.preventDefault();
    const validationErrors = validateDependent(formState);
    setFormErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const cleaned = {
      dependent_name: formState.dependent_name.trim(),
      relationship: formState.relationship,
      dependent_dob: formState.dependent_dob.trim(),
    };

    if (editingId) {
      setDependents((prev) =>
        prev.map((item) => (item.id === editingId ? { ...item, ...cleaned } : item))
      );
    } else {
      const newDep = {
        id: `dep-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        ...cleaned,
      };
      setDependents((prev) => [...prev, newDep]);
    }

    cancelForm();
  };

  const handleRemoveDependent = (id) => {
    if (editingId === id) {
      cancelForm();
    }
    setDependents((prev) => prev.filter((item) => item.id !== id));
  };

  const handleContinueClick = () => {
    if (isAdding || editingId) {
      setUnsavedWarning('Please save or cancel the open dependent form before continuing.');
      return;
    }
    onContinue({
      ...draft,
      dependents,
    });
  };

  const renderDependentForm = (mode) => (
    <form
      onSubmit={handleSaveDependent}
      noValidate
      className="rounded-xl border border-neutral-300 bg-neutral-50 p-4 sm:p-5"
    >
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-bold text-slate-900">
          {mode === 'edit' ? 'Edit dependent' : 'Add a spouse or child'}
        </h2>
        {mode === 'add' && (
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => openAddForm('Spouse')}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50"
            >
              Use sample spouse
            </button>
            <button
              type="button"
              onClick={() => openAddForm('Child')}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50"
            >
              Use sample child
            </button>
          </div>
        )}
      </div>

      <div className="space-y-3.5">
        <div>
          <label htmlFor="dep_name" className="block text-sm font-semibold text-slate-800">
            Dependent Full Name <span className="text-rose-600">*</span>
          </label>
          <input
            id="dep_name"
            type="text"
            value={formState.dependent_name}
            onChange={(e) => handleFieldChange('dependent_name', e.target.value)}
            placeholder="e.g., Ananya Mehta"
            aria-invalid={Boolean(formErrors.dependent_name)}
            className={`mt-1 block min-h-[44px] w-full rounded-xl border bg-white px-3.5 py-2 text-base text-slate-900 focus:outline-none focus:ring-2 ${
              formErrors.dependent_name
                ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                : 'border-slate-300 focus:border-neutral-900 focus:ring-neutral-900/15'
            }`}
          />
          {formErrors.dependent_name && (
            <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
              {formErrors.dependent_name}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div>
            <span className="block text-sm font-semibold text-slate-800">
              Relationship <span className="text-rose-600">*</span>
            </span>
            <div className="mt-1 grid grid-cols-2 gap-2" role="group" aria-label="Dependent relationship">
              {['Spouse', 'Child'].map((rel) => {
                const selected = formState.relationship === rel;
                return (
                  <button
                    key={rel}
                    type="button"
                    onClick={() => handleFieldChange('relationship', rel)}
                    aria-pressed={selected}
                    className={`min-h-[44px] rounded-xl border px-3 py-2 text-sm font-semibold transition ${
                      selected
                        ? 'border-neutral-900 bg-neutral-900 text-white shadow-2xs'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {rel}
                  </button>
                );
              })}
            </div>
            {formErrors.relationship && (
              <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                {formErrors.relationship}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="dep_dob" className="block text-sm font-semibold text-slate-800">
              Date of Birth <span className="text-rose-600">*</span>
            </label>
            <input
              id="dep_dob"
              type="date"
              value={formState.dependent_dob}
              onChange={(e) => handleFieldChange('dependent_dob', e.target.value)}
              aria-invalid={Boolean(formErrors.dependent_dob)}
              className={`mt-1 block min-h-[44px] w-full rounded-xl border bg-white px-3.5 py-2 text-base text-slate-900 focus:outline-none focus:ring-2 ${
                formErrors.dependent_dob
                  ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                  : 'border-slate-300 focus:border-neutral-900 focus:ring-neutral-900/15'
              }`}
            />
            {formErrors.dependent_dob && (
              <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                {formErrors.dependent_dob}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={cancelForm}
          className="min-h-[42px] rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="min-h-[42px] rounded-xl bg-neutral-900 px-4 py-2 text-sm font-semibold text-white shadow-xs hover:bg-neutral-800"
        >
          {mode === 'edit' ? 'Save Dependent Changes' : 'Save Dependent'}
        </button>
      </div>
    </form>
  );

  return (
    <div>
      <StepIndicator currentStep={2} />

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
              Review your dependents
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Add, edit, or remove spouse and child records. You can proceed with zero, one, or
              multiple dependents.
            </p>
          </div>

          {!isAdding && !editingId && (
            <button
              type="button"
              onClick={() => openAddForm()}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-neutral-300 bg-neutral-100 px-3.5 py-2 text-sm font-semibold text-neutral-900 transition hover:bg-neutral-200"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add dependent</span>
            </button>
          )}
        </div>

        {unsavedWarning && (
          <div
            role="alert"
            className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-900"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
            <span>{unsavedWarning}</span>
          </div>
        )}

        {/* Dependent List */}
        <div className="mt-5 space-y-3">
          {dependents.length === 0 && !isAdding && (
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
              <Users className="mx-auto h-8 w-8 text-slate-400" aria-hidden="true" />
              <p className="mt-2 text-sm font-semibold text-slate-800">No dependents listed</p>
              <p className="mt-1 text-xs text-slate-600">
                If you are covering only yourself, click Continue to Review. Otherwise add a spouse
                or child below.
              </p>
              <button
                type="button"
                onClick={() => openAddForm()}
                className="mt-4 inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-neutral-900 shadow-xs ring-1 ring-slate-300 hover:bg-slate-50"
              >
                <UserPlus className="h-4 w-4" aria-hidden="true" />
                <span>Add spouse or child</span>
              </button>
            </div>
          )}

          {dependents.map((dep) =>
            editingId === dep.id ? (
              <div key={dep.id}>{renderDependentForm('edit')}</div>
            ) : (
              <div
                key={dep.id}
                className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-base font-bold text-slate-900">{dep.dependent_name}</span>
                    <span className="rounded-full bg-neutral-900 px-2.5 py-0.5 text-xs font-semibold text-white">
                      {dep.relationship}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600">
                    Date of birth: <span className="font-mono font-medium text-slate-800">{dep.dependent_dob}</span>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEditForm(dep)}
                    aria-label={`Edit ${dep.dependent_name}`}
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 sm:flex-none"
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRemoveDependent(dep.id)}
                    aria-label={`Remove ${dep.dependent_name}`}
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-rose-200 bg-white px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50 sm:flex-none"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            )
          )}

          {isAdding && <div>{renderDependentForm('add')}</div>}
        </div>

        {/* Navigation */}
        <div className="mt-7 flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-between">
          <button
            type="button"
            onClick={() => onBack({ ...draft, dependents })}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Personal Details</span>
          </button>

          <button
            type="button"
            onClick={handleContinueClick}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-neutral-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
          >
            <span>Continue to Review ({dependents.length} dependent{dependents.length === 1 ? '' : 's'})</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
