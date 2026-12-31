import { useState } from 'react';
import { Bell, Check, CheckCheck, FileText, Info, ListChecks, X } from 'lucide-react';

const TYPE_META = {
  circular: {
    label: 'New Circular',
    icon: FileText,
    badgeClass: 'bg-blue-50 text-[#0B1F3A] border-blue-200',
  },
  update: {
    label: 'Important Update',
    icon: Info,
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  reminder: {
    label: 'Procedure Reminder',
    icon: ListChecks,
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
};

export function NotificationCentre({
  notifications = [],
  onMarkRead,
  onMarkAllRead,
  onDismiss,
  onSelectNotification,
}) {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState('all');

  const unreadCount = notifications.filter((n) => !n.read).length;
  const visibleNotifications =
    filter === 'unread' ? notifications.filter((n) => !n.read) : notifications;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Open Notification Centre"
        className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-[#0B1F3A] cursor-pointer"
      >
        <Bell className="h-4 w-4" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#FF9933] px-1 text-[10px] font-bold text-[#0B1F3A]">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl border border-slate-200 bg-white shadow-xl z-50">
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
            <div>
              <h3 className="text-sm font-bold text-[#0B1F3A]">Notification Centre</h3>
              <p className="text-xs text-slate-500">
                {unreadCount} unread {unreadCount === 1 ? 'alert' : 'alerts'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={onMarkAllRead}
                  className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-[#0B1F3A] hover:bg-slate-100 cursor-pointer"
                >
                  <CheckCheck className="h-3.5 w-3.5" />
                  Mark all read
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Notification Centre"
                className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex gap-2 border-b border-slate-100 px-4 py-2 text-xs">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`rounded-md px-2.5 py-1 font-medium cursor-pointer ${
                filter === 'all'
                  ? 'bg-[#0B1F3A] text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              All ({notifications.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('unread')}
              className={`rounded-md px-2.5 py-1 font-medium cursor-pointer ${
                filter === 'unread'
                  ? 'bg-[#0B1F3A] text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              Unread ({unreadCount})
            </button>
          </div>

          <div className="max-h-80 divide-y divide-slate-100 overflow-y-auto">
            {visibleNotifications.length === 0 ? (
              <div className="px-4 py-8 text-center text-xs text-slate-500">
                No notifications to display.
              </div>
            ) : (
              visibleNotifications.map((item) => {
                const meta = TYPE_META[item.type] || TYPE_META.update;
                const Icon = meta.icon;
                return (
                  <div
                    key={item.id}
                    className={`flex gap-3 px-4 py-3 transition-colors ${
                      item.read ? 'bg-white' : 'bg-slate-50/80'
                    }`}
                  >
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0B1F3A]/5 text-[#0B1F3A]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-block rounded border px-1.5 py-0.5 text-[10px] font-semibold ${meta.badgeClass}`}
                        >
                          {meta.label}
                        </span>
                        <span className="text-[11px] text-slate-400">{item.time}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectNotification?.(item);
                          setOpen(false);
                        }}
                        className="mt-1 block text-left text-xs font-semibold text-[#0B1F3A] hover:underline cursor-pointer"
                      >
                        {item.title}
                      </button>
                      <p className="mt-0.5 text-xs text-slate-600">{item.message}</p>
                      <div className="mt-2 flex items-center gap-3 text-[11px]">
                        {!item.read && (
                          <button
                            type="button"
                            onClick={() => onMarkRead?.(item.id)}
                            className="inline-flex items-center gap-1 font-medium text-[#0B1F3A] hover:underline cursor-pointer"
                          >
                            <Check className="h-3 w-3" />
                            Mark read
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onDismiss?.(item.id)}
                          className="text-slate-400 hover:text-slate-600 cursor-pointer"
                        >
                          Dismiss
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
