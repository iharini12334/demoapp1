import { useState } from 'react';
import { CheckCircle2, Clock, Loader2 } from 'lucide-react';
import { Badge } from './Badge';

const INITIAL_ITEMS = [
  {
    id: 'APP-2026-1042',
    title: 'Birth & Death Certificate Verification',
    department: 'General Administration',
    updated: 'Dec 30, 2026',
    status: 'In Progress',
  },
  {
    id: 'APP-2026-1018',
    title: 'State Scholarship & Academic Verification',
    department: 'Education',
    updated: 'Dec 27, 2026',
    status: 'Pending',
  },
  {
    id: 'APP-2026-0981',
    title: 'Property Tax & Land Record Extract',
    department: 'Revenue',
    updated: 'Dec 24, 2026',
    status: 'Completed',
  },
  {
    id: 'APP-2026-0954',
    title: 'Digital Health Card Registration',
    department: 'Health',
    updated: 'Dec 18, 2026',
    status: 'Completed',
  },
];

const STATUSES = ['Pending', 'In Progress', 'Completed'];

const STATUS_BADGE = {
  Pending: 'neutral',
  'In Progress': 'saffron',
  Completed: 'success',
};

const STATUS_ICON = {
  Pending: Clock,
  'In Progress': Loader2,
  Completed: CheckCircle2,
};

export function ProgressTracker() {
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [filter, setFilter] = useState('All');

  const updateStatus = (id, nextStatus) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: nextStatus, updated: 'Just now' }
          : item
      )
    );
  };

  const counts = {
    Pending: items.filter((i) => i.status === 'Pending').length,
    'In Progress': items.filter((i) => i.status === 'In Progress').length,
    Completed: items.filter((i) => i.status === 'Completed').length,
  };

  const visibleItems =
    filter === 'All' ? items : items.filter((i) => i.status === filter);

  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[#0B1F3A]">
            My Progress
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Track and update your applications across Pending, In Progress, and
            Completed statuses.
          </p>
        </div>
      </div>

      {/* Status Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        {STATUSES.map((status) => {
          const Icon = STATUS_ICON[status];
          const isActive = filter === status;
          return (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(isActive ? 'All' : status)}
              className={`flex items-center justify-between rounded-xl border p-4 text-left transition-all cursor-pointer ${
                isActive
                  ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white'
                  : 'border-slate-200 bg-white text-[#0B1F3A] hover:border-[#0B1F3A]/40'
              }`}
            >
              <div>
                <span
                  className={`text-xs font-semibold uppercase tracking-wide ${
                    isActive ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {status}
                </span>
                <p className="mt-1 text-2xl font-bold">{counts[status]}</p>
              </div>
              <Icon
                className={`h-6 w-6 ${
                  isActive ? 'text-[#FF9933]' : 'text-slate-400'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {['All', ...STATUSES].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              filter === tab
                ? 'bg-[#0B1F3A] text-white'
                : 'bg-slate-200/70 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Application List */}
      <div className="space-y-3">
        {visibleItems.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:flex-row sm:items-center"
          >
            <div>
              <span className="text-xs font-semibold text-slate-500">
                {item.id} • {item.department}
              </span>
              <h3 className="mt-1 text-base font-semibold text-[#0B1F3A]">
                {item.title}
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Last updated: {item.updated}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Badge variant={STATUS_BADGE[item.status]}>{item.status}</Badge>
              <select
                aria-label={`Change status for ${item.title}`}
                value={item.status}
                onChange={(e) => updateStatus(item.id, e.target.value)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
