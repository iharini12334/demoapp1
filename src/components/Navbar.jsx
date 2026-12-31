import {
  Bookmark,
  Compass,
  LayoutGrid,
  LayoutDashboard,
  ListChecks,
  PhoneCall,
  ShieldCheck,
  User,
} from 'lucide-react';
import { Button } from './Button';
import { NotificationCentre } from './NotificationCentre';

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'explore', label: 'Explore', icon: Compass },
  { id: 'categories', label: 'Categories', icon: LayoutGrid },
  { id: 'saved', label: 'Saved', icon: Bookmark },
  { id: 'progress', label: 'My Progress', icon: ListChecks },
  { id: 'profile', label: 'Profile', icon: User },
];

export function Navbar({
  activeTab = 'dashboard',
  onTabChange,
  notifications = [],
  onMarkNotificationRead,
  onMarkAllNotificationsRead,
  onDismissNotification,
  onSelectNotification,
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
      {/* Top official utility bar */}
      <div className="bg-[#0B1F3A] text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-2 text-xs">
          <span className="flex items-center gap-2 text-slate-200">
            <span className="inline-block h-2 w-2 rounded-full bg-[#FF9933]" />
            Official Citizen Services &amp; Public Records Portal
          </span>
          <span className="hidden items-center gap-1.5 text-slate-300 sm:inline-flex">
            <PhoneCall className="h-3.5 w-3.5 text-[#FF9933]" />
            Helpline: 1800-11-2026
          </span>
        </div>
      </div>

      {/* Main navigation */}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
        <button
          type="button"
          onClick={() => onTabChange?.('dashboard')}
          className="flex items-center gap-3 text-left cursor-pointer"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B1F3A] text-[#FF9933]">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <span className="block text-lg font-bold leading-none tracking-tight text-[#0B1F3A]">
              Circulara
            </span>
            <span className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
              Digital Governance
            </span>
          </div>
        </button>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onTabChange?.(id)}
                className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#0B1F3A] text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-[#0B1F3A]'
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${
                    isActive ? 'text-[#FF9933]' : 'text-slate-400'
                  }`}
                />
                {label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <NotificationCentre
            notifications={notifications}
            onMarkRead={onMarkNotificationRead}
            onMarkAllRead={onMarkAllNotificationsRead}
            onDismiss={onDismissNotification}
            onSelectNotification={onSelectNotification}
          />
          <Button
            variant="primary"
            size="sm"
            onClick={() => onTabChange?.('explore')}
          >
            New Request
          </Button>
        </div>
      </div>

      {/* Mobile / Tablet scrollable navigation */}
      <nav
        aria-label="Mobile"
        className="flex gap-1 overflow-x-auto border-t border-slate-100 px-4 py-2 lg:hidden"
      >
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onTabChange?.(id)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#0B1F3A] text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Icon
                className={`h-3.5 w-3.5 ${
                  isActive ? 'text-[#FF9933]' : 'text-slate-400'
                }`}
              />
              {label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
