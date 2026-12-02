import { useState } from 'react';
import Navbar from './components/Navbar';
import LoginScreen from './components/LoginScreen';
import WelcomeScreen from './components/WelcomeScreen';
import PersonalDetailsScreen from './components/PersonalDetailsScreen';
import DependentsScreen from './components/DependentsScreen';
import ReviewScreen from './components/ReviewScreen';
import TeamProgressScreen from './components/TeamProgressScreen';
import HrAdminScreen from './components/HrAdminScreen';
import {
  generateReferenceNumber,
  loadActiveEmployeeId,
  loadLoggedInState,
  loadRoster,
  resetRoster,
  saveActiveEmployeeId,
  saveLoggedInState,
  saveRoster,
} from './utils/storage';

function cloneEmployeeToDraft(employee) {
  return {
    originalEmployeeId: employee.employee_id,
    employee_id: employee.employee_id,
    employee_name: employee.employee_name,
    employee_dob: employee.employee_dob,
    contact_number: employee.contact_number,
    department: employee.department,
    dependents: (employee.dependents || []).map((dep) => ({ ...dep })),
  };
}

export default function App() {
  const [roster, setRoster] = useState(() => loadRoster());
  const [activeEmployeeId, setActiveEmployeeId] = useState(() =>
    loadActiveEmployeeId(loadRoster())
  );
  const [isLoggedIn, setIsLoggedIn] = useState(() => loadLoggedInState());
  const [activeTab, setActiveTab] = useState('employee');
  const [employeeStep, setEmployeeStep] = useState('welcome');
  const [draft, setDraft] = useState(null);
  const [confirmedResult, setConfirmedResult] = useState(null);

  const activeEmployee =
    roster.find((emp) => emp.employee_id === activeEmployeeId) || roster[0];

  const handleSelectTab = (tab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoginSuccess = (matchedEmployee) => {
    setActiveEmployeeId(matchedEmployee.employee_id);
    saveActiveEmployeeId(matchedEmployee.employee_id);
    setIsLoggedIn(true);
    saveLoggedInState(true);
    setDraft(null);
    setConfirmedResult(null);
    setEmployeeStep('welcome');
    setActiveTab('employee');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    saveLoggedInState(false);
    setDraft(null);
    setConfirmedResult(null);
    setEmployeeStep('welcome');
    setActiveTab('employee');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSwitchEmployee = (nextId) => {
    setActiveEmployeeId(nextId);
    saveActiveEmployeeId(nextId);
    setDraft(null);
    setConfirmedResult(null);
    setEmployeeStep('welcome');
  };

  const handleStartVerification = () => {
    setDraft(cloneEmployeeToDraft(activeEmployee));
    setConfirmedResult(null);
    setEmployeeStep('personal');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePersonalContinue = (updatedDraft) => {
    setDraft(updatedDraft);
    setEmployeeStep('dependents');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDependentsBack = (updatedDraft) => {
    setDraft(updatedDraft);
    setEmployeeStep('personal');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDependentsContinue = (updatedDraft) => {
    setDraft(updatedDraft);
    setEmployeeStep('review');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmSubmit = () => {
    if (!draft) return;

    const nowIso = new Date().toISOString();
    const referenceNumber = generateReferenceNumber(draft.employee_id);
    const updatedRecord = {
      employee_id: draft.employee_id,
      employee_name: draft.employee_name,
      employee_dob: draft.employee_dob,
      contact_number: draft.contact_number,
      department: draft.department,
      verification_status: 'Verified',
      verified_at: nowIso,
      reference_number: referenceNumber,
      dependents: draft.dependents.map((dep) => ({ ...dep })),
    };

    const nextRoster = roster.map((emp) =>
      emp.employee_id === draft.originalEmployeeId ? updatedRecord : emp
    );

    setRoster(nextRoster);
    saveRoster(nextRoster);
    setActiveEmployeeId(updatedRecord.employee_id);
    saveActiveEmployeeId(updatedRecord.employee_id);
    setConfirmedResult(updatedRecord);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReturnHome = () => {
    setConfirmedResult(null);
    setDraft(null);
    setEmployeeStep('welcome');
    setActiveTab('employee');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetDemoData = () => {
    const freshRoster = resetRoster();
    const defaultId = loadActiveEmployeeId(freshRoster);
    setRoster(freshRoster);
    setActiveEmployeeId(defaultId);
    setDraft(null);
    setConfirmedResult(null);
    setEmployeeStep('welcome');
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar
        activeTab={activeTab}
        isLoggedIn={isLoggedIn}
        onSelectTab={handleSelectTab}
        onGoHome={handleReturnHome}
        onLogout={handleLogout}
      />

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {activeTab === 'employee' && (
          <>
            {!isLoggedIn ? (
              <LoginScreen roster={roster} onLoginSuccess={handleLoginSuccess} />
            ) : (
              <>
                {employeeStep === 'welcome' && (
                  <WelcomeScreen
                    employee={activeEmployee}
                    roster={roster}
                    onStartVerification={handleStartVerification}
                    onSwitchEmployee={handleSwitchEmployee}
                    onViewTeamProgress={() => handleSelectTab('progress')}
                  />
                )}

                {employeeStep === 'personal' && draft && (
                  <PersonalDetailsScreen
                    draft={draft}
                    existingOtherIds={roster
                      .filter((emp) => emp.employee_id !== draft.originalEmployeeId)
                      .map((emp) => emp.employee_id)}
                    onBack={() => setEmployeeStep('welcome')}
                    onContinue={handlePersonalContinue}
                  />
                )}

                {employeeStep === 'dependents' && draft && (
                  <DependentsScreen
                    draft={draft}
                    onBack={handleDependentsBack}
                    onContinue={handleDependentsContinue}
                  />
                )}

                {employeeStep === 'review' && draft && (
                  <ReviewScreen
                    draft={draft}
                    roster={roster}
                    onEditPersonal={() => setEmployeeStep('personal')}
                    onEditDependents={() => setEmployeeStep('dependents')}
                    onConfirmSubmit={handleConfirmSubmit}
                    confirmedResult={confirmedResult}
                    onReturnHome={handleReturnHome}
                    onViewTeamProgress={() => handleSelectTab('progress')}
                    onOpenAdmin={() => handleSelectTab('admin')}
                  />
                )}
              </>
            )}
          </>
        )}

        {activeTab === 'progress' && (
          <TeamProgressScreen
            roster={roster}
            onGoToVerify={() => {
              setActiveTab('employee');
              setEmployeeStep('welcome');
            }}
          />
        )}

        {activeTab === 'admin' && (
          <HrAdminScreen roster={roster} onResetDemoData={handleResetDemoData} />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-5xl space-y-1 px-4">
          <p className="font-semibold text-neutral-900">
            Created by Aryan Gaur - Prototype developed - Employee Verification portal
          </p>
          <p>
            Prototype with synthetic dummy data only • Not a live insurer or medical system
          </p>
        </div>
      </footer>
    </div>
  );
}
