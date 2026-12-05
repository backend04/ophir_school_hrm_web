import { NavLink } from 'react-router-dom';

export interface NavItem {
  label: string;
  to: string;
  end?: boolean;
}

export interface NavbarProps {
  items?: NavItem[];
}

const DEFAULT_NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', to: '/dashboard', end: true },
  { label: 'Employee', to: '/dashboard/employees', end: false },
];

export function Navbar({ items = DEFAULT_NAV_ITEMS }: NavbarProps) {
  return (
    <nav
      aria-label="Main navigation"
      className="bg-white border-b border-slate-200 px-6"
    >
      <div className="max-w-7xl mx-auto flex items-center gap-2 py-2 overflow-x-auto">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition whitespace-nowrap ${
                isActive
                  ? 'bg-slate-100 text-slate-900 border border-slate-200/80 shadow-2xs'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-transparent'
              }`
            }
          >
            <span>{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}