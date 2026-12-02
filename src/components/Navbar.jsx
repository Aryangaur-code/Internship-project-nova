import { ShieldCheck, Users, ClipboardList, Sparkles, LogOut, LogIn } from 'lucide-react';

export default function Navbar({
  activeTab,
  isLoggedIn,
  onSelectTab,
  onGoHome,
  onLogout,
}) {
  const navItems = [
    {
      id: 'employee',
      label: isLoggedIn ? 'My Verification' : 'Sign In',
      shortLabel: isLoggedIn ? 'Verify' : 'Sign In',
      icon: isLoggedIn ? ShieldCheck : LogIn,
    },
    { id: 'progress', label: 'Team Progress', shortLabel: 'Team', icon: Users },
    { id: 'admin', label: 'HR Admin', shortLabel: 'HR Admin', icon: ClipboardList },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto max-w-5xl px-4 py-3 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={onGoHome || (() => onSelectTab('employee'))}
              className="flex items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 rounded-lg"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-neutral-900 text-white shadow-sm">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-bold tracking-tight text-slate-900 sm:text-base">
                  Nova Employee Verification Portal
                </span>
                <span className="block text-xs text-slate-500">
                  1 April Health Renewal • Prototype
                </span>
              </span>
            </button>

            <span className="inline-flex shrink-0 items-center rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
              Demo Only
            </span>
          </div>

          <div className="flex items-center gap-2">
            <nav
              aria-label="Primary navigation"
              className="grid flex-1 grid-cols-3 gap-1.5 rounded-xl bg-slate-100 p-1 sm:flex sm:flex-none sm:items-center"
            >
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectTab(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors sm:px-3.5 sm:text-sm ${
                      isActive
                        ? 'bg-neutral-900 text-white shadow-sm'
                        : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="sm:hidden">{item.shortLabel}</span>
                    <span className="hidden sm:inline">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {isLoggedIn && (
              <button
                type="button"
                onClick={onLogout}
                title="Sign out"
                aria-label="Sign out"
                className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 sm:text-sm"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Sign out</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
