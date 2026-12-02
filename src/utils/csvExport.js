export const CSV_HEADERS = [
  'employee_id',
  'employee_name',
  'employee_dob',
  'employee_contact',
  'person_type',
  'dependent_name',
  'relationship',
  'dependent_dob',
  'verification_status',
  'verified_at',
];

/**
 * Escapes a single CSV field according to RFC 4180 (commas, quotes, newlines).
 */
export function escapeCsvCell(value) {
  const str = value === null || value === undefined ? '' : String(value);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Converts the employee roster into normalized flat CSV rows:
 * one row per covered person (Employee row + one row per Dependent).
 */
export function buildCsvRows(employees) {
  const rows = [];

  for (const emp of employees) {
    const baseEmployee = {
      employee_id: emp.employee_id || '',
      employee_name: emp.employee_name || '',
      employee_dob: emp.employee_dob || '',
      employee_contact: emp.contact_number || '',
      verification_status: emp.verification_status || 'Pending',
      verified_at: emp.verified_at || '',
    };

    rows.push({
      ...baseEmployee,
      person_type: 'Employee',
      dependent_name: '',
      relationship: 'Self',
      dependent_dob: '',
    });

    const dependents = Array.isArray(emp.dependents) ? emp.dependents : [];
    for (const dep of dependents) {
      rows.push({
        ...baseEmployee,
        person_type: 'Dependent',
        dependent_name: dep.dependent_name || '',
        relationship: dep.relationship || '',
        dependent_dob: dep.dependent_dob || '',
      });
    }
  }

  return rows;
}

/**
 * Generates clean CSV text with UTF-8 BOM and CRLF line endings for Excel compatibility.
 * Contains zero decorative headers or summary footers.
 */
export function generateCsvContent(employees) {
  const rows = buildCsvRows(employees);
  const headerLine = CSV_HEADERS.map(escapeCsvCell).join(',');
  const dataLines = rows.map((row) =>
    CSV_HEADERS.map((col) => escapeCsvCell(row[col])).join(',')
  );
  return `\uFEFF${[headerLine, ...dataLines].join('\r\n')}`;
}

/**
 * Triggers a browser download of the generated CSV file.
 */
export function downloadRosterCsv(employees, filename = 'nova_verified_roster_demo.csv') {
  const csvContent = generateCsvContent(employees);
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
