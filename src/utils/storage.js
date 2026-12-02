import { buildInitialRoster, DEFAULT_DEMO_EMPLOYEE_ID } from '../data/demoData';

const ROSTER_STORAGE_KEY = 'nova_demo_roster_v2';
const ACTIVE_ID_STORAGE_KEY = 'nova_demo_active_employee_id_v1';
const LOGGED_IN_STORAGE_KEY = 'nova_demo_logged_in_v1';

/**
 * Loads the demo employee roster from LocalStorage, falling back to seed dummy data.
 */
export function loadRoster() {
  try {
    const saved = window.localStorage.getItem(ROSTER_STORAGE_KEY);
    if (!saved) {
      const initial = buildInitialRoster();
      saveRoster(initial);
      return initial;
    }
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      const initial = buildInitialRoster();
      saveRoster(initial);
      return initial;
    }
    return parsed;
  } catch {
    return buildInitialRoster();
  }
}

/**
 * Persists the demo roster array into LocalStorage.
 */
export function saveRoster(roster) {
  try {
    window.localStorage.setItem(ROSTER_STORAGE_KEY, JSON.stringify(roster));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

/**
 * Resets LocalStorage roster back to the original 30 synthetic dummy records.
 */
export function resetRoster() {
  const fresh = buildInitialRoster();
  saveRoster(fresh);
  saveActiveEmployeeId(DEFAULT_DEMO_EMPLOYEE_ID);
  return fresh;
}

/**
 * Loads the currently simulated employee ID from LocalStorage.
 */
export function loadActiveEmployeeId(roster) {
  try {
    const saved = window.localStorage.getItem(ACTIVE_ID_STORAGE_KEY);
    if (saved && roster.some((emp) => emp.employee_id === saved)) {
      return saved;
    }
  } catch {
    // Fallback below
  }
  return DEFAULT_DEMO_EMPLOYEE_ID;
}

/**
 * Saves the currently simulated employee ID to LocalStorage.
 */
export function saveActiveEmployeeId(employeeId) {
  try {
    window.localStorage.setItem(ACTIVE_ID_STORAGE_KEY, employeeId);
  } catch {
    // Ignore storage errors
  }
}

/**
 * Loads whether a simulated employee is currently signed in.
 */
export function loadLoggedInState() {
  try {
    return window.localStorage.getItem(LOGGED_IN_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

/**
 * Saves simulated login state in LocalStorage.
 */
export function saveLoggedInState(isLoggedIn) {
  try {
    window.localStorage.setItem(LOGGED_IN_STORAGE_KEY, isLoggedIn ? 'true' : 'false');
  } catch {
    // Ignore storage errors
  }
}

/**
 * Generates a deterministic-looking demo confirmation reference number.
 */
export function generateReferenceNumber(employeeId) {
  const digits = String(employeeId || '0000').replace(/\D/g, '') || '0000';
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `NOVA-DEMO-${digits}-${rand}`;
}
