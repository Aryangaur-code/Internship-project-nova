import rawDataset from '../../employee_dummy_data.json';

export const DEPARTMENTS = [
  'Engineering',
  'HR',
  'Finance',
  'Sales',
  'Operations',
  'Marketing',
];

export const DEFAULT_DEMO_EMPLOYEE_ID = 'DEMO1004';

/**
 * Normalizes the raw dummy JSON dataset into internal state records
 * with stable dependent IDs and demo timestamps for pre-verified entries.
 */
export function buildInitialRoster() {
  return rawDataset.employees.map((emp, idx) => {
    const isVerified = emp.verification_status === 'Verified';
    return {
      employee_id: emp.employee_id,
      employee_name: emp.employee_name,
      employee_dob: emp.employee_dob,
      contact_number: emp.contact_number,
      department: emp.department,
      verification_status: emp.verification_status,
      verified_at: isVerified
        ? new Date(Date.UTC(2026, 2, 18, 9 + (idx % 8), (idx * 7) % 60, 0)).toISOString()
        : '',
      reference_number: isVerified ? `NOVA-DEMO-${emp.employee_id.replace(/\D/g, '')}-10${idx}` : '',
      dependents: (emp.dependents || []).map((dep, depIdx) => ({
        id: `${emp.employee_id}-dep-${depIdx + 1}`,
        dependent_name: dep.dependent_name,
        relationship: dep.relationship,
        dependent_dob: dep.dependent_dob,
      })),
    };
  });
}

/**
 * Masks an employee ID for display on the welcome screen (e.g. DEMO1004 -> DEMO-••04).
 */
export function maskEmployeeId(employeeId) {
  const cleaned = String(employeeId || '').trim();
  if (cleaned.length <= 4) return cleaned;
  const prefix = cleaned.slice(0, 4);
  const suffix = cleaned.slice(-2);
  return `${prefix}-••${suffix}`;
}
