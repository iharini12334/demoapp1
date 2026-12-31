import {
  ArrowRight,
  Bell,
  BookmarkCheck,
  Briefcase,
  CheckCircle2,
  Clock,
  FileCheck2,
  GraduationCap,
  HandHeart,
  HeartPulse,
  Landmark,
  Receipt,
  Search,
  Sprout,
} from 'lucide-react';
import { Badge } from './Badge';
import { Button } from './Button';

const STATS = [
  {
    label: 'Active Applications',
    value: '3',
    hint: '1 in final review',
    icon: FileCheck2,
  },
  {
    label: 'Approved Requests',
    value: '12',
    hint: 'Last 12 months',
    icon: CheckCircle2,
  },
  {
    label: 'Saved Circulars',
    value: '7',
    hint: '2 updated this week',
    icon: BookmarkCheck,
  },
  {
    label: 'Avg. Processing',
    value: '3.2d',
    hint: 'Faster than 5d SLA',
    icon: Clock,
  },
];

const FEATURED_CIRCULARS = [
  {
    code: 'CIR-2026/412',
    department: 'Civil Registry',
    title: 'QR-Verifiable Digital Birth & Death Certificates',
    date: 'Dec 28, 2026',
    isoDate: '2026-12-28',
    keywords: ['qr', 'digital', 'birth', 'death', 'certificate', 'signature'],
    summary:
      'All municipal certificates issued from Jan 1, 2027 carry tamper-proof QR verification.',
  },
  {
    code: 'CIR-2026/398',
    department: 'Municipal',
    title: 'Q1 Property Tax Early-Payment Rebate',
    date: 'Dec 22, 2026',
    isoDate: '2026-12-22',
    keywords: ['property', 'tax', 'rebate', 'payment', 'q1', 'residential'],
    summary:
      '5% rebate available on annual residential property tax paid online before Jan 31, 2027.',
  },
  {
    code: 'CIR-2026/385',
    department: 'Commerce',
    title: 'Unified Trade License Renewal Window',
    date: 'Dec 15, 2026',
    isoDate: '2026-12-15',
    keywords: ['trade', 'license', 'renewal', 'business', 'retail', 'permit'],
    summary:
      'Single-window renewal for local retail and service establishments is now open.',
  },
];

const NOTIFICATIONS = [
  {
    id: 1,
    title: 'Application APP-2026-1042 moved to Final Review',
    time: '2 hours ago',
    unread: true,
  },
  {
    id: 2,
    title: 'Property Tax receipt #PT-88412 is ready to download',
    time: 'Yesterday',
    unread: true,
  },
  {
    id: 3,
    title: 'New circular published by Civil Registry Department',
    time: 'Dec 28, 2026',
    unread: false,
  },
];

const CATEGORY_SHORTCUTS = [
  { name: 'Education', icon: GraduationCap, count: '9 services' },
  { name: 'Employment', icon: Briefcase, count: '6 services' },
  { name: 'Revenue', icon: Receipt, count: '8 services' },
  { name: 'Health', icon: HeartPulse, count: '7 services' },
  { name: 'Public Welfare', icon: HandHeart, count: '10 services' },
  { name: 'Agriculture', icon: Sprout, count: '5 services' },
  { name: 'General Administration', icon: Landmark, count: '12 services' },
];

export function DashboardView({
  query,
  onQueryChange,
  onExplore,
  onSelectCategory,
  onViewProgress,
}) {
  const normalizedQuery = query.trim().toLowerCase();

  const matchingCirculars = FEATURED_CIRCULARS.filter((item) => {
    if (!normalizedQuery) return true;
    return (
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.department.toLowerCase().includes(normalizedQuery) ||
      item.code.toLowerCase().includes(normalizedQuery) ||
      item.date.toLowerCase().includes(normalizedQuery) ||
      item.isoDate.includes(normalizedQuery) ||
      item.keywords.some((kw) => kw.toLowerCase().includes(normalizedQuery))
    );
  });

  return (
    <div className="space-y-10">
      {/* Welcome & Search Section */}
      <section className="bg-[#0B1F3A] text-white">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:py-14">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <Badge variant="saffron" className="bg-[#FF9933]/20 text-[#FF9933]">
                Citizen Dashboard
              </Badge>
              <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Welcome back, Aarav
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Search public services, review official circulars, and track your
                active applications in one place.
              </p>
            </div>

            <div className="flex w-full max-w-lg flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => onQueryChange(e.target.value)}
                  placeholder="Search by title, department, keyword, ref # (CIR-2026/412), or date..."
                  className="w-full rounded-lg border border-white/15 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#FF9933] focus:outline-none"
                />
              </div>
              <Button variant="primary" size="md" onClick={onExplore}>
                Search
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-10 px-5 pb-4">
        {/* Statistics */}
        <section aria-label="Statistics">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map(({ label, value, hint, icon: Icon }) => (
              <div
                key={label}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    {label}
                  </span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B1F3A]/5 text-[#0B1F3A]">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <p className="mt-3 text-2xl font-bold text-[#0B1F3A]">{value}</p>
                <p className="mt-1 text-xs text-slate-500">{hint}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Circulars + Notifications */}
        <section className="grid gap-6 lg:grid-cols-3">
          {/* Featured Circulars */}
          <div className="space-y-4 lg:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-[#0B1F3A]">
                  Featured Circulars
                </h2>
                <p className="text-sm text-slate-600">
                  Latest official gazettes and policy updates.
                </p>
              </div>
              <Button variant="ghost" size="sm" onClick={onExplore}>
                View all
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-3">
              {matchingCirculars.length > 0 ? (
                matchingCirculars.map((item) => (
                  <article
                    key={item.code}
                    className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-colors hover:border-[#0B1F3A]/30"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Badge variant="saffron">{item.department}</Badge>
                        <span className="text-xs font-semibold text-slate-500">
                          {item.code}
                        </span>
                      </div>
                      <span className="text-xs text-slate-500">{item.date}</span>
                    </div>
                    <h3 className="mt-2.5 text-base font-semibold text-[#0B1F3A]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{item.summary}</p>
                  </article>
                ))
              ) : (
                <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center">
                  <p className="text-sm font-medium text-[#0B1F3A]">
                    No circulars matched &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Try searching by title, department, keyword, reference number, or date.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-3"
                    onClick={() => onQueryChange('')}
                  >
                    Clear search
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Notifications */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold tracking-tight text-[#0B1F3A]">
                Notifications
              </h2>
              <Badge variant="navy">2 New</Badge>
            </div>

            <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white shadow-xs">
              {NOTIFICATIONS.map((note) => (
                <button
                  key={note.id}
                  type="button"
                  onClick={onViewProgress}
                  className="flex w-full items-start gap-3 p-4 text-left transition-colors hover:bg-slate-50 cursor-pointer"
                >
                  <div
                    className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                      note.unread
                        ? 'bg-[#FF9933]/15 text-[#D97706]'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    <Bell className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-[#0B1F3A]">
                      {note.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">{note.time}</p>
                  </div>
                  {note.unread && (
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#FF9933]" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Category Shortcuts */}
        <section>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-[#0B1F3A]">
                Category Shortcuts
              </h2>
              <p className="text-sm text-slate-600">
                Jump directly to services by government department.
              </p>
            </div>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {CATEGORY_SHORTCUTS.map(({ name, icon: Icon, count }) => (
              <button
                key={name}
                type="button"
                onClick={() => onSelectCategory(name)}
                className="flex flex-col items-start rounded-xl border border-slate-200 bg-white p-4 text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#0B1F3A]/40 hover:shadow-md cursor-pointer"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B1F3A] text-[#FF9933]">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="mt-3 text-sm font-semibold text-[#0B1F3A]">
                  {name}
                </span>
                <span className="mt-0.5 text-xs text-slate-500">{count}</span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
