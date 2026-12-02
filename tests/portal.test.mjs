import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isValidIsoDate,
  validateDependent,
  validateLoginCredentials,
  validatePersonalDetails,
} from '../src/utils/validation.js';
import {
  buildCsvRows,
  CSV_HEADERS,
  escapeCsvCell,
  generateCsvContent,
} from '../src/utils/csvExport.js';

test('isValidIsoDate validates YYYY-MM-DD and rejects invalid calendar dates', () => {
  assert.equal(isValidIsoDate('1998-04-12'), true);
  assert.equal(isValidIsoDate('2024-02-29'), true);
  assert.equal(isValidIsoDate('2023-02-29'), false);
  assert.equal(isValidIsoDate('1998-13-01'), false);
  assert.equal(isValidIsoDate('12-04-1998'), false);
  assert.equal(isValidIsoDate(''), false);
});

test('validatePersonalDetails rejects missing/invalid fields and accepts valid dummy data', () => {
  const invalid = validatePersonalDetails({
    employee_id: '',
    employee_name: '',
    employee_dob: '2099-01-01',
    contact_number: '123',
  });
  assert.ok(invalid.employee_id);
  assert.ok(invalid.employee_name);
  assert.ok(invalid.employee_dob);
  assert.ok(invalid.contact_number);

  const valid = validatePersonalDetails({
    employee_id: 'DEMO1004',
    employee_name: 'Aryan Gaur',
    employee_dob: '1999-06-25',
    contact_number: '0000001004',
  });
  assert.deepEqual(valid, {});

  const duplicate = validatePersonalDetails(
    {
      employee_id: 'DEMO1001',
      employee_name: 'Aryan Gaur',
      employee_dob: '1999-06-25',
      contact_number: '0000001004',
    },
    ['DEMO1001', 'DEMO1002']
  );
  assert.ok(duplicate.employee_id);
});

test('validateDependent enforces name, relationship, and realistic age ranges', () => {
  const missing = validateDependent({
    dependent_name: '',
    relationship: 'Friend',
    dependent_dob: '2099-01-01',
  });
  assert.ok(missing.dependent_name);
  assert.ok(missing.relationship);
  assert.ok(missing.dependent_dob);

  const validSpouse = validateDependent({
    dependent_name: 'Rohan Singh',
    relationship: 'Spouse',
    dependent_dob: '1998-12-02',
  });
  assert.deepEqual(validSpouse, {});

  const validChild = validateDependent({
    dependent_name: 'Ishaan Verma',
    relationship: 'Child',
    dependent_dob: '2021-05-14',
  });
  assert.deepEqual(validChild, {});
});

test('escapeCsvCell properly escapes commas, quotes, and line breaks', () => {
  assert.equal(escapeCsvCell('Aarav Mehta'), 'Aarav Mehta');
  assert.equal(escapeCsvCell('Mehta, Aarav'), '"Mehta, Aarav"');
  assert.equal(escapeCsvCell('Aarav "Ace" Mehta'), '"Aarav ""Ace"" Mehta"');
  assert.equal(escapeCsvCell('Line1\nLine2'), '"Line1\nLine2"');
});

test('generateCsvContent produces exact columns, one row per covered person, and clean formatting', () => {
  const sampleEmployees = [
    {
      employee_id: 'DEMO1001',
      employee_name: 'Aarav Mehta',
      employee_dob: '1998-04-12',
      contact_number: '0000001001',
      verification_status: 'Verified',
      verified_at: '2026-03-18T09:00:00.000Z',
      dependents: [
        {
          dependent_name: 'Ananya, Mehta',
          relationship: 'Spouse',
          dependent_dob: '1999-07-21',
        },
      ],
    },
    {
      employee_id: 'DEMO1002',
      employee_name: 'Diya Sharma',
      employee_dob: '1997-11-03',
      contact_number: '0000001002',
      verification_status: 'Pending',
      verified_at: '',
      dependents: [],
    },
  ];

  const rows = buildCsvRows(sampleEmployees);
  assert.equal(rows.length, 3);
  assert.equal(rows[0].person_type, 'Employee');
  assert.equal(rows[0].relationship, 'Self');
  assert.equal(rows[0].dependent_name, '');
  assert.equal(rows[0].dependent_dob, '');

  assert.equal(rows[1].person_type, 'Dependent');
  assert.equal(rows[1].relationship, 'Spouse');
  assert.equal(rows[1].dependent_name, 'Ananya, Mehta');
  assert.equal(rows[1].dependent_dob, '1999-07-21');

  const csv = generateCsvContent(sampleEmployees);
  assert.ok(csv.startsWith('\uFEFF'));
  const lines = csv.slice(1).split('\r\n');
  assert.equal(lines.length, 4); // header + 3 covered-person rows
  assert.equal(lines[0], CSV_HEADERS.join(','));
  assert.ok(lines[2].includes('"Ananya, Mehta"'));
});

test('validateLoginCredentials requires matching associated demo employee info', () => {
  const roster = [
    {
      employee_id: 'DEMO1004',
      employee_name: 'Aryan Gaur',
      employee_dob: '1999-06-25',
      contact_number: '0000001004',
    },
  ];

  const emptyResult = validateLoginCredentials(
    { employee_id: '', employee_name: '', employee_dob: '', contact_number: '' },
    roster
  );
  assert.equal(emptyResult.matchedEmployee, null);
  assert.ok(emptyResult.errors.employee_id);
  assert.ok(emptyResult.errors.employee_name);

  const mismatchResult = validateLoginCredentials(
    {
      employee_id: 'DEMO1004',
      employee_name: 'Aryan Gaur',
      employee_dob: '1999-06-24',
      contact_number: '0000001004',
    },
    roster
  );
  assert.equal(mismatchResult.matchedEmployee, null);
  assert.ok(mismatchResult.errors.form);

  const okResult = validateLoginCredentials(
    {
      employee_id: 'demo1004',
      employee_name: '  aryan gaur ',
      employee_dob: '1999-06-25',
      contact_number: '0000001004',
    },
    roster
  );
  assert.deepEqual(okResult.errors, {});
  assert.equal(okResult.matchedEmployee.employee_id, 'DEMO1004');
});
