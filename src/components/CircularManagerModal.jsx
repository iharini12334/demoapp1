import { useState } from 'react';
import { Save, X } from 'lucide-react';
import { Button } from './Button';

const CATEGORIES = [
  'Education',
  'Employment',
  'Revenue',
  'Health',
  'Public Welfare',
  'Agriculture',
  'General Administration',
];

const STATUSES = ['Active', 'Updated', 'Archived'];

export function CircularManagerModal({ circular, onSave, onClose }) {
  const [title, setTitle] = useState(circular?.title || '');
  const [department, setDepartment] = useState(circular?.department || '');
  const [category, setCategory] = useState(circular?.category || 'General Administration');
  const [status, setStatus] = useState(circular?.status || 'Active');

  if (!circular) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...circular,
      title: title.trim() || circular.title,
      department: department.trim() || circular.department,
      category,
      status,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-base font-bold text-[#0B1F3A]">Edit Demonstration Circular</h3>
            <p className="text-xs text-slate-500">{circular.code}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <label className="block text-sm">
            <span className="text-xs font-medium text-slate-500">Title</span>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
            />
          </label>

          <label className="block text-sm">
            <span className="text-xs font-medium text-slate-500">Department</span>
            <input
              type="text"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
            />
          </label>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="text-xs font-medium text-slate-500">Category</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-sm">
              <span className="text-xs font-medium text-slate-500">Status</span>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <Button type="button" variant="outline" size="sm" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              <Save className="h-4 w-4" />
              Save Changes
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
