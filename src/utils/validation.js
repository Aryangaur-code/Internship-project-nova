/**
 * Checks whether a string is a valid YYYY-MM-DD calendar date.
 */
export function isValidIsoDate(dateStr) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return false;
  }
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

/**
 * Computes age in whole years relative to today's UTC date.
 */
function calculateAgeYears(dateStr) {
  const [year, month, day] = dateStr.split('-').map(Number);
  const now = new Date();
  const todayYear = now.getFullYear();
  const todayMonth = now.getMonth() + 1;
  const todayDay = now.getDate();

  let age = todayYear - year;
  if (todayMonth < month || (todayMonth === month && todayDay < day)) {
    age -= 1;
  }
  return age;
}

/**
 * Returns true if the YYYY-MM-DD date is strictly in the future relative to local today.
 */
function isFutureDate(dateStr) {
  const [year, month, day] = dateStr.split('-').map(Number);
  const input = new Date(year, month - 1, day);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return input > today;
}

/**
 * Validates employee personal details form fields.
 * Returns a map of fieldName -> errorMessage. Empty object means valid.
 */
export function validatePersonalDetails(values, existingOtherIds = []) {
  const errors = {};
  const employeeId = String(values.employee_id || '').trim();
  const employeeName = String(values.employee_name || '').trim();
  const employeeDob = String(values.employee_dob || '').trim();
  const contactNumber = String(values.contact_number || '').trim();

  if (!employeeId) {
    errors.employee_id = 'Dummy Employee ID is required (e.g., DEMO1004).';
  } else if (!/^[A-Za-z0-9-]{4,20}$/.test(employeeId)) {
    errors.employee_id = 'Use 4–20 letters, numbers, or hyphens (e.g., DEMO1004).';
  } else if (
    existingOtherIds.some((id) => id.toLowerCase() === employeeId.toLowerCase())
  ) {
    errors.employee_id = 'This Demo Employee ID is already used by another record.';
  }

  if (!employeeName) {
    errors.employee_name = 'Full name is required.';
  } else if (employeeName.length < 2) {
    errors.employee_name = 'Enter at least 2 characters for the name.';
  } else if (/^\d+$/.test(employeeName)) {
    errors.employee_name = 'Name cannot contain only numbers.';
  }

  if (!employeeDob) {
    errors.employee_dob = 'Date of birth is required (YYYY-MM-DD).';
  } else if (!isValidIsoDate(employeeDob)) {
    errors.employee_dob = 'Enter a valid date in YYYY-MM-DD format.';
  } else if (isFutureDate(employeeDob)) {
    errors.employee_dob = 'Date of birth cannot be in the future.';
  } else {
    const age = calculateAgeYears(employeeDob);
    if (age < 18 || age > 100) {
      errors.employee_dob = 'Employee age must be between 18 and 100 years.';
    }
  }

  const digitsOnly = contactNumber.replace(/[\s-]/g, '');
  if (!contactNumber) {
    errors.contact_number = 'Demo contact number is required.';
  } else if (!/^\d{10}$/.test(digitsOnly)) {
    errors.contact_number = 'Enter a 10-digit placeholder number (e.g., 0000001004).';
  }

  return errors;
}

/**
 * Validates a single dependent record (Spouse or Child).
 * Returns a map of fieldName -> errorMessage. Empty object means valid.
 */
export function validateDependent(dep) {
  const errors = {};
  const name = String(dep.dependent_name || '').trim();
  const relationship = String(dep.relationship || '').trim();
  const dob = String(dep.dependent_dob || '').trim();

  if (!name) {
    errors.dependent_name = 'Dependent full name is required.';
  } else if (name.length < 2) {
    errors.dependent_name = 'Enter at least 2 characters for the dependent name.';
  } else if (/^\d+$/.test(name)) {
    errors.dependent_name = 'Dependent name cannot contain only numbers.';
  }

  if (!['Spouse', 'Child'].includes(relationship)) {
    errors.relationship = 'Select Spouse or Child.';
  }

  if (!dob) {
    errors.dependent_dob = 'Date of birth is required (YYYY-MM-DD).';
  } else if (!isValidIsoDate(dob)) {
    errors.dependent_dob = 'Enter a valid date in YYYY-MM-DD format.';
  } else if (isFutureDate(dob)) {
    errors.dependent_dob = 'Date of birth cannot be in the future.';
  } else {
    const age = calculateAgeYears(dob);
    if (relationship === 'Spouse' && (age < 18 || age > 105)) {
      errors.dependent_dob = 'Spouse age must be between 18 and 105 years.';
    } else if (relationship === 'Child' && (age < 0 || age > 30)) {
      errors.dependent_dob = 'Child age for this demo roster must be 0–30 years.';
    }
  }

  return errors;
}

/**
 * Validates login form fields and matches the user's associated record in the demo roster.
 * Returns { errors, matchedEmployee }.
 */
export function validateLoginCredentials(values, roster) {
  const errors = {};
  const employeeId = String(values.employee_id || '').trim();
  const employeeName = String(values.employee_name || '').trim();
  const employeeDob = String(values.employee_dob || '').trim();
  const contactNumber = String(values.contact_number || '').replace(/[\s-]/g, '').trim();

  if (!employeeId) {
    errors.employee_id = 'Dummy Employee ID is required (e.g., DEMO1004).';
  }
  if (!employeeName) {
    errors.employee_name = 'Full name is required.';
  }
  if (!employeeDob) {
    errors.employee_dob = 'Date of birth is required (YYYY-MM-DD).';
  } else if (!isValidIsoDate(employeeDob)) {
    errors.employee_dob = 'Enter a valid date in YYYY-MM-DD format.';
  }
  if (!contactNumber) {
    errors.contact_number = 'Demo contact number is required.';
  } else if (!/^\d{10}$/.test(contactNumber)) {
    errors.contact_number = 'Enter a 10-digit placeholder number (e.g., 0000001004).';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, matchedEmployee: null };
  }

  const candidate = roster.find(
    (emp) => emp.employee_id.toLowerCase() === employeeId.toLowerCase()
  );

  if (
    !candidate ||
    candidate.employee_name.trim().toLowerCase() !== employeeName.toLowerCase() ||
    candidate.employee_dob !== employeeDob ||
    candidate.contact_number.replace(/[\s-]/g, '').trim() !== contactNumber
  ) {
    return {
      errors: {
        form: 'The entered Employee ID, Name, Date of Birth, or Contact Number does not match a demo roster record.',
      },
      matchedEmployee: null,
    };
  }

  return { errors: {}, matchedEmployee: candidate };
}

