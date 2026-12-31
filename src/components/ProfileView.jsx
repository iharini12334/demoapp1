import { useState } from 'react';
import { Bookmark, CheckCircle2, Clock, Edit3, Save, X } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { validateProfile } from '../utils/validators';
import { Badge } from './Badge';
import { Button } from './Button';

const INITIAL_PROFILE = {
  fullName: 'Aarav Sharma',
  citizenId: 'CIR-9042-8810',
  email: 'aarav.sharma@example.in',
  district: 'Central Metro',
  phone: '+91 98765 43210',
};

export function ProfileView({ savedCount = 0, procedureStatuses = {} }) {
  const [profile, setProfile] = useLocalStorage('circulara_profile', INITIAL_PROFILE);
  const [draft, setDraft] = useState(INITIAL_PROFILE);
  const [isEditing, setIsEditing] = useState(false);
  const [errors, setErrors] = useState({});

  const statuses = Object.values(procedureStatuses);
  const completedCount = statuses.filter((s) => s === 'completed').length;
  const inProgressCount = statuses.filter((s) => s === 'in_progress').length;
  const pendingCount = statuses.filter((s) => s === 'pending').length;

  const handleEdit = () => {
    setDraft(profile);
    setErrors({});
    setIsEditing(true);
  };

  const handleCancel = () => {
    setDraft(profile);
    setErrors({});
    setIsEditing(false);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const result = validateProfile(draft);
    if (result.hasErrors) {
      setErrors(result.errors);
      return;
    }
    setProfile({
      ...draft,
      fullName: draft.fullName.trim(),
      email: draft.email.trim(),
      district: draft.district.trim(),
      phone: draft.phone.trim(),
    });
    setErrors({});
    setIsEditing(false);
  };

  return (
    <div className="space-y-6">
      <section className="max-w-3xl rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <Badge variant="navy">Verified Citizen</Badge>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#0B1F3A]">
              Citizen Profile
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Manage your verified identity details and track your saved circulars and procedures.
            </p>
          </div>
          {!isEditing && (
            <Button variant="outline" size="sm" onClick={handleEdit}>
              <Edit3 className="h-4 w-4" />
              Edit Profile
            </Button>
          )}
        </div>

        {isEditing ? (
          <form onSubmit={handleSave} className="mt-6 space-y-4 border-t border-slate-100 pt-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="text-xs font-medium text-slate-500">Full Name</span>
                <input
                  type="text"
                  value={draft.fullName}
                  onChange={(e) => setDraft({ ...draft, fullName: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
                />
                {errors.fullName && (
                  <span className="mt-1 block text-xs text-red-600">{errors.fullName}</span>
                )}
              </label>
              <label className="block text-sm">
                <span className="text-xs font-medium text-slate-500">Citizen ID</span>
                <input
                  type="text"
                  value={draft.citizenId}
                  disabled
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-500"
                />
              </label>
              <label className="block text-sm">
                <span className="text-xs font-medium text-slate-500">Email</span>
                <input
                  type="email"
                  value={draft.email}
                  onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
                />
                {errors.email && (
                  <span className="mt-1 block text-xs text-red-600">{errors.email}</span>
                )}
              </label>
              <label className="block text-sm">
                <span className="text-xs font-medium text-slate-500">District</span>
                <input
                  type="text"
                  value={draft.district}
                  onChange={(e) => setDraft({ ...draft, district: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
                />
                {errors.district && (
                  <span className="mt-1 block text-xs text-red-600">{errors.district}</span>
                )}
              </label>
              <label className="block text-sm sm:col-span-2">
                <span className="text-xs font-medium text-slate-500">Phone Number</span>
                <input
                  type="text"
                  value={draft.phone}
                  onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
                />
                {errors.phone && (
                  <span className="mt-1 block text-xs text-red-600">{errors.phone}</span>
                )}
              </label>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <Button type="submit" variant="primary" size="sm">
                <Save className="h-4 w-4" />
                Save Changes
              </Button>
              <Button type="button" variant="outline" size="sm" onClick={handleCancel}>
                <X className="h-4 w-4" />
                Cancel
              </Button>
            </div>
          </form>
        ) : (
          <div className="mt-6 grid gap-4 border-t border-slate-100 pt-5 text-sm sm:grid-cols-2">
            <div>
              <span className="text-xs font-medium text-slate-500">Full Name</span>
              <p className="font-semibold text-[#0B1F3A]">{profile.fullName}</p>
            </div>
            <div>
              <span className="text-xs font-medium text-slate-500">Citizen ID</span>
              <p className="font-semibold text-[#0B1F3A]">{profile.citizenId}</p>
            </div>
            <div>
              <span className="text-xs font-medium text-slate-500">Email</span>
              <p className="font-semibold text-[#0B1F3A]">{profile.email}</p>
            </div>
            <div>
              <span className="text-xs font-medium text-slate-500">District</span>
              <p className="font-semibold text-[#0B1F3A]">{profile.district}</p>
            </div>
            <div>
              <span className="text-xs font-medium text-slate-500">Phone Number</span>
              <p className="font-semibold text-[#0B1F3A]">{profile.phone}</p>
            </div>
          </div>
        )}
      </section>

      <section className="grid max-w-3xl gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Saved Circulars</span>
            <Bookmark className="h-4 w-4 text-[#FF9933]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#0B1F3A]">{savedCount}</p>
          <p className="mt-1 text-xs text-slate-500">Bookmarked for quick access</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Completed Procedures</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#0B1F3A]">{completedCount}</p>
          <p className="mt-1 text-xs text-slate-500">Finished government workflows</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Active / Pending</span>
            <Clock className="h-4 w-4 text-[#0B1F3A]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#0B1F3A]">
            {inProgressCount + pendingCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {inProgressCount} in progress · {pendingCount} pending
          </p>
        </div>
      </section>
    </div>
  );
}
