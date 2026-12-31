import { useState } from 'react';
import { Bookmark, Calendar, Copy, FileText, Hash, Pencil, RotateCcw, Trash2 } from 'lucide-react';
import { Badge } from './Badge';
import { CircularManagerModal } from './CircularManagerModal';

const ARCHIVE_CIRCULARS = [
  {
    code: 'CIR-2026/412',
    title: 'QR-Verifiable Digital Birth & Death Certificates',
    category: 'General Administration',
    department: 'General Admin',
    docType: 'Circular',
    date: 'Dec 28, 2026',
    isoDate: '2026-12-28',
    status: 'Active',
  },
  {
    code: 'CIR-2026/398',
    title: 'Q1 Property Tax Early-Payment Rebate',
    category: 'Revenue',
    department: 'Revenue & Land',
    docType: 'Notification',
    date: 'Dec 22, 2026',
    isoDate: '2026-12-22',
    status: 'Active',
  },
  {
    code: 'CIR-2026/385',
    title: 'State Scholarship & Academic Verification Portal',
    category: 'Education',
    department: 'Department of Education',
    docType: 'Guideline',
    date: 'Dec 15, 2026',
    isoDate: '2026-12-15',
    status: 'Active',
  },
  {
    code: 'CIR-2026/340',
    title: 'Employment Exchange & Skill Registration Norms',
    category: 'Employment',
    department: 'Labour & Employment',
    docType: 'Order',
    date: 'Nov 19, 2026',
    isoDate: '2026-11-19',
    status: 'Amended',
  },
  {
    code: 'CIR-2026/275',
    title: 'Public Health Immunization & Digital Health Card',
    category: 'Health',
    department: 'Public Health',
    docType: 'Circular',
    date: 'Oct 04, 2026',
    isoDate: '2026-10-04',
    status: 'Active',
  },
  {
    code: 'CIR-2026/210',
    title: 'Kharif Crop Insurance & Seed Subsidy Disbursement',
    category: 'Agriculture',
    department: 'Agriculture & Farmers',
    docType: 'Notification',
    date: 'Aug 12, 2026',
    isoDate: '2026-08-12',
    status: 'Active',
  },
  {
    code: 'CIR-2025/190',
    title: 'Annual Pensioner Life Certificate Submission',
    category: 'Public Welfare',
    department: 'Social Welfare',
    docType: 'Order',
    date: 'Nov 10, 2025',
    isoDate: '2025-11-10',
    status: 'Archived',
  },
];

const STATUS_VARIANTS = {
  Active: 'success',
  Amended: 'saffron',
  Archived: 'neutral',
};

const CATEGORIES = ['All', ...new Set(ARCHIVE_CIRCULARS.map((c) => c.category))];
const DEPARTMENTS = ['All', ...new Set(ARCHIVE_CIRCULARS.map((c) => c.department))];
const DOC_TYPES = ['All', ...new Set(ARCHIVE_CIRCULARS.map((c) => c.docType))];

export function CircularArchive({
  query = '',
  onSelectCircular,
  bookmarkedCodes = [],
  onToggleBookmark,
}) {
  const [circulars, setCirculars] = useState(ARCHIVE_CIRCULARS);
  const [editingCircular, setEditingCircular] = useState(null);
  const [category, setCategory] = useState('All');
  const [department, setDepartment] = useState('All');
  const [dateFilter, setDateFilter] = useState('All');
  const [docType, setDocType] = useState('All');
  const [sortOrder, setSortOrder] = useState('newest');

  const normalized = query.trim().toLowerCase();

  const handleSaveEdit = (updated) => {
    setCirculars((prev) => prev.map((c) => (c.code === updated.code ? updated : c)));
    setEditingCircular(null);
  };

  const handleDuplicate = (item) => {
    const copy = {
      ...item,
      code: `${item.code}-COPY-${Math.floor(100 + Math.random() * 900)}`,
      title: `${item.title} (Copy)`,
      status: 'Active',
    };
    setCirculars((prev) => [copy, ...prev]);
  };

  const handleDelete = (code) => {
    setCirculars((prev) => prev.filter((c) => c.code !== code));
  };

  const items = circulars.filter((item) => {
    const matchesQuery =
      !normalized ||
      item.title.toLowerCase().includes(normalized) ||
      item.code.toLowerCase().includes(normalized) ||
      item.category.toLowerCase().includes(normalized) ||
      item.department.toLowerCase().includes(normalized) ||
      item.docType.toLowerCase().includes(normalized) ||
      item.date.toLowerCase().includes(normalized) ||
      item.status.toLowerCase().includes(normalized);

    const matchesCategory = category === 'All' || item.category === category;
    const matchesDept = department === 'All' || item.department === department;
    const matchesType = docType === 'All' || item.docType === docType;

    let matchesDate = true;
    if (dateFilter === '2026') matchesDate = item.isoDate.startsWith('2026');
    if (dateFilter === '2025') matchesDate = item.isoDate.startsWith('2025');
    if (dateFilter === 'last30') matchesDate = item.isoDate >= '2026-12-01';

    return (
      matchesQuery &&
      matchesCategory &&
      matchesDept &&
      matchesType &&
      matchesDate
    );
  }).sort((a, b) =>
    sortOrder === 'newest'
      ? b.isoDate.localeCompare(a.isoDate)
      : a.isoDate.localeCompare(b.isoDate)
  );

  const hasActiveFilters =
    category !== 'All' ||
    department !== 'All' ||
    dateFilter !== 'All' ||
    docType !== 'All' ||
    sortOrder !== 'newest';

  const resetFilters = () => {
    setCategory('All');
    setDepartment('All');
    setDateFilter('All');
    setDocType('All');
    setSortOrder('newest');
  };

  return (
    <section className="space-y-5">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[#0B1F3A]">
            Circular Archive
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Filter official circulars by category, department, date, and document type.
          </p>
        </div>
        <span className="text-xs font-medium text-slate-500">
          {items.length} of {circulars.length} circulars
        </span>
      </div>

      {/* Filter & Sort Bar */}
      <div className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:grid-cols-2 lg:grid-cols-5">
        <label className="block text-xs font-medium text-slate-600">
          Category
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-xs font-medium text-slate-600">
          Department
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
          >
            {DEPARTMENTS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-xs font-medium text-slate-600">
          Publication Date
          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
          >
            <option value="All">All Dates</option>
            <option value="last30">Last 30 Days</option>
            <option value="2026">Year 2026</option>
            <option value="2025">Year 2025</option>
          </select>
        </label>

        <label className="block text-xs font-medium text-slate-600">
          Document Type
          <select
            value={docType}
            onChange={(e) => setDocType(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
          >
            {DOC_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-xs font-medium text-slate-600">
          Sort By
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </label>
      </div>

      {hasActiveFilters && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A] hover:text-[#D97706] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset filters
          </button>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <article
            key={item.code}
            onClick={() => onSelectCircular?.(item)}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-[#0B1F3A]/30 hover:shadow-md cursor-pointer"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant="navy">{item.department}</Badge>
                <div className="flex items-center gap-1.5">
                  <Badge variant="saffron">{item.docType}</Badge>
                  <Badge variant={STATUS_VARIANTS[item.status] || 'neutral'}>
                    {item.status}
                  </Badge>
                  <button
                    type="button"
                    aria-label="Edit circular"
                    onClick={(e) => {
                      e.stopPropagation();
                      setEditingCircular(item);
                    }}
                    className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-[#0B1F3A] cursor-pointer"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Duplicate circular"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDuplicate(item);
                    }}
                    className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-[#0B1F3A] cursor-pointer"
                  >
                    <Copy className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Delete circular"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(item.code);
                    }}
                    className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                  {onToggleBookmark && (
                    <button
                      type="button"
                      aria-label={
                        bookmarkedCodes.includes(item.code)
                          ? `Remove bookmark for ${item.title}`
                          : `Bookmark ${item.title}`
                      }
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleBookmark(item);
                      }}
                      className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-[#D97706] cursor-pointer"
                    >
                      <Bookmark
                        className={`h-4 w-4 ${
                          bookmarkedCodes.includes(item.code)
                            ? 'fill-[#FF9933] text-[#FF9933]'
                            : ''
                        }`}
                      />
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-3 flex items-start gap-2.5">
                <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#FF9933]" />
                <h3 className="text-base font-semibold leading-snug text-[#0B1F3A]">
                  {item.title}
                </h3>
              </div>
              <p className="mt-1.5 text-xs font-medium text-slate-500">
                Category: {item.category}
              </p>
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
      {editingCircular && (
        <CircularManagerModal
          circular={editingCircular}
          onSave={handleSaveEdit}
          onClose={() => setEditingCircular(null)}
        />
      )}
    </section>
  );
}
