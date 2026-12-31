import { Bookmark, CheckCircle2, Eye, History, Trash2, UserCheck } from 'lucide-react';
import { Button } from './Button';

const ACTIVITY_META = {
  view: { label: 'Viewed Circular', icon: Eye, color: 'text-[#0B1F3A] bg-slate-100' },
  bookmark: { label: 'Bookmark Updated', icon: Bookmark, color: 'text-[#D97706] bg-amber-50' },
  procedure: { label: 'Procedure Completed', icon: CheckCircle2, color: 'text-emerald-700 bg-emerald-50' },
  profile: { label: 'Profile Updated', icon: UserCheck, color: 'text-[#0B1F3A] bg-blue-50' },
};

export function ActivityHistory({ activities = [], onClearHistory }) {
  return (
    <section className="max-w-3xl rounded-xl border border-slate-200 bg-white p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <History className="h-5 w-5 text-[#0B1F3A]" />
          <div>
            <h3 className="text-base font-bold text-[#0B1F3A]">Activity History</h3>
            <p className="text-xs text-slate-500">
              Recent circulars viewed, bookmarks, completed procedures, and profile updates.
            </p>
          </div>
        </div>
        {activities.length > 0 && (
          <Button variant="outline" size="sm" onClick={onClearHistory}>
            <Trash2 className="h-3.5 w-3.5" />
            Clear History
          </Button>
        )}
      </div>

      {activities.length === 0 ? (
        <div className="py-8 text-center text-sm text-slate-500">
          No recorded activity yet.
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-slate-100">
          {activities.map((item) => {
            const meta = ACTIVITY_META[item.type] || ACTIVITY_META.view;
            const Icon = meta.icon;
            return (
              <li key={item.id} className="flex items-start justify-between gap-3 py-3 text-sm">
                <div className="flex items-start gap-3">
                  <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${meta.color}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-medium text-[#0B1F3A]">{item.title}</p>
                    <p className="text-xs text-slate-500">{meta.label}</p>
                  </div>
                </div>
                <span className="shrink-0 text-xs text-slate-400">{item.time}</span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
