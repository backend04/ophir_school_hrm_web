import { useEffect, useRef, useState } from 'react';
import type { AuthUser } from '../services/Auth/authService';

export interface UserMenuProps {
  user?: AuthUser | null;
  onLogout?: () => void;
  onProfileClick?: () => void;
}

export function UserMenu({ user, onLogout, onProfileClick }: UserMenuProps) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const displayName = user?.name?.trim() || 'HR User';
  const displayRole = user?.role?.trim() || 'HR Staff';
  const userInitial = displayName.charAt(0).toUpperCase() || 'H';

  return (
    <div ref={menuRef} className="relative">
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="flex items-center gap-3 rounded-xl px-2.5 py-1.5 hover:bg-slate-100/80 transition cursor-pointer text-left"
      >
        <div className="hidden sm:block text-right">
          <p className="text-sm font-semibold text-slate-900 leading-tight">
            {displayName}
          </p>
          <p className="text-xs text-slate-500 leading-tight mt-0.5">
            {displayRole}
          </p>
        </div>

        <div className="h-9 w-9 rounded-full bg-slate-100 border border-slate-200 text-slate-800 flex items-center justify-center text-sm font-semibold shrink-0">
          {userInitial}
        </div>

        <svg
          className={`w-4 h-4 text-slate-500 transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {/* Dropdown Popover */}
      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-64 rounded-xl bg-white border border-slate-200 shadow-lg py-1.5 z-50"
        >
          {/* Account Profile Item */}
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onProfileClick?.();
            }}
            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-800 bg-slate-100/80 hover:bg-slate-100 transition cursor-pointer text-left"
          >
            <svg
              className="w-4 h-4 text-slate-600 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
              />
            </svg>
            <span className="font-medium">Account Profile</span>
          </button>

          <div className="my-1 border-t border-slate-100" />

          {/* Active Role / Workspace Info */}
          <div className="px-4 py-2">
            <p className="text-xs font-semibold text-slate-500">
              Active Role & Account
            </p>
            <div className="mt-1.5 flex items-center gap-2.5 text-xs text-slate-600">
              <svg
                className="w-4 h-4 text-slate-400 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
                />
              </svg>
              <div className="truncate">
                <p className="font-medium text-slate-700 truncate">
                  {displayRole} (Current)
                </p>
                {user?.email && (
                  <p className="text-[11px] text-slate-400 truncate">
                    {user.email}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="my-1 border-t border-slate-100" />

          {/* Logout Item */}
          {onLogout && (
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpen(false);
                onLogout();
              }}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-rose-600 hover:bg-rose-50 transition cursor-pointer text-left"
            >
              <svg
                className="w-4 h-4 text-rose-600 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9"
                />
              </svg>
              <span>Logout</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}