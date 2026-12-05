import { Outlet } from 'react-router-dom';
import type { AuthUser } from '../../services/Auth/authService';
import { Navbar } from '../../components/Navbar';
import { UserMenu } from '../../components/UserMenu';

export interface MainLayoutProps {
  user?: AuthUser | null;
  onLogout?: () => void;
  onProfileClick?: () => void;
}

export function MainLayout({
  user,
  onLogout,
  onProfileClick,
}: MainLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50/70">
      {/* Top Bar */}
      <header className="bg-white border-b border-slate-200/80 px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Brand / System Title */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-9 w-9 rounded-full bg-slate-900 text-white flex items-center justify-center text-sm font-semibold shrink-0">
              HR
            </div>
            <div className="min-w-0">
              <h1 className="text-base font-semibold text-slate-900 leading-tight truncate">
                HR Management System
              </h1>
              <p className="text-xs text-slate-500 truncate">
                Human Resources Workspace
              </p>
            </div>
          </div>

          {/* Right User Dropdown */}
          <UserMenu
            user={user}
            onLogout={onLogout}
            onProfileClick={onProfileClick}
          />
        </div>
      </header>

      {/* Sub-navigation Bar */}
      <Navbar />

      {/* Page Content */}
      <main className="flex-1 px-6 py-6">
        <div className="max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}