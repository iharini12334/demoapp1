import { Calendar, FileText, Hash } from 'lucide-react';
import { Badge } from './Badge';

const ARCHIVE_CIRCULARS = [
  {
    code: 'CIR-2026/412',
    title: 'QR-Verifiable Digital Birth & Death Certificates',
    department: 'Civil Registry',
    date: 'Dec 28, 2026',
    status: 'Active',
  },
  {
    code: 'CIR-2026/398',
    title: 'Q1 Property Tax Early-Payment Rebate',
    department: 'Municipal',
    date: 'Dec 22, 2026',
    status: 'Active',
  },
  {
    code: 'CIR-2026/385',
    title: 'Unified Trade License Renewal Window',
    department: 'Commerce',
    date: 'Dec 15, 2026',
    status: 'Active',
  },
  {
    code: 'CIR-2026/340',
    title: 'Revised Citizen ID Address Verification Norms',
    department: 'Identity',
    date: 'Nov 19, 2026',
    status: 'Amended',
  },
  {
    code: 'CIR-2026/275',
    title: 'Online RTI & Legal Aid Filing Guidelines',
    department: 'Justice',
    date: 'Oct 04, 2026',
    status: 'Active',
  },
  {
    code: 'CIR-2025/190',
    title: 'Annual Pensioner Life Certificate Submission',
    department: 'Welfare',
    date: 'Nov 10, 2025',
    status: 'Archived',
  },
];

const STATUS_VARIANTS = {
  Active: 'success',
  Amended: 'saffron',
  Archived: 'neutral',
};

export function CircularArchive({ query = '' }) {
  const normalized = query.trim().toLowerCase();

  const items = ARCHIVE_CIRCULARS.filter((item) => {
    if (!normalized) return true;
    return (
      item.title.toLowerCase().includes(normalized) ||
      item.code.toLowerCase().includes(normalized) ||
      item.department.toLowerCase().includes(normalized) ||
      item.date.toLowerCase().includes(normalized) ||
      item.status.toLowerCase().includes(normalized)
    );
  });

  return (
    <section className="space-y-4">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[#0B1F3A]">
            Circular Archive
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Official gazettes, reference numbers, departments, dates, and current status.
          </p>
        </div>
        <span className="text-xs font-medium text-slate-500">
          {items.length} of {ARCHIVE_CIRCULARS.length} circulars
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <article
            key={item.code}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-[#0B1F3A]/30 hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <Badge variant="navy">{item.department}</Badge>
                <Badge variant={STATUS_VARIANTS[item.status] || 'neutral'}>
                  {item.status}
                </Badge>
              </div>

              <div className="mt-3 flex items-start gap-2.5">
                <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#FF9933]" />
                <h3 className="text-base font-semibold leading-snug text-[#0B1F3A]">
                  {item.title}
                </h3>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1 font-semibold text-slate-600">
                <Hash className="h-3.5 w-3.5 text-slate-400" />
                {item.code}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-slate-400" />
                {item.date}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
