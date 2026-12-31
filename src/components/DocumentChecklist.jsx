import { CheckSquare, Square } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Badge } from './Badge';

const DEFAULT_DOCUMENTS = [
  'Government-issued Citizen ID (Aadhaar / Passport / Voter ID)',
  'Proof of Current Residential Address (Utility Bill or Lease)',
  'Completed & Signed Application Form',
  'Supporting Department Reference / Previous Certificate (if applicable)',
];

export function DocumentChecklist({ documents = DEFAULT_DOCUMENTS }) {
  const [checked, setChecked] = useLocalStorage('circulara_document_checklist', {});

  const toggle = (doc) => {
    setChecked((prev) => ({ ...prev, [doc]: !prev[doc] }));
  };

  const verifiedCount = documents.filter((doc) => checked[doc]).length;
  const allVerified = verifiedCount === documents.length;

  return (
    <div className="mt-8 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-semibold text-[#0B1F3A]">
          Required Document Checklist
        </h2>
        <Badge variant={allVerified ? 'success' : 'saffron'}>
          {verifiedCount} of {documents.length} verified
        </Badge>
      </div>

      <ul className="space-y-2.5">
        {documents.map((doc) => {
          const isChecked = Boolean(checked[doc]);
          return (
            <li key={doc}>
              <button
                type="button"
                onClick={() => toggle(doc)}
                aria-pressed={isChecked}
                className={`flex w-full items-center gap-3 rounded-xl border p-3.5 text-left text-sm transition-colors cursor-pointer ${
                  isChecked
                    ? 'border-emerald-200 bg-emerald-50/60 text-[#0B1F3A]'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {isChecked ? (
                  <CheckSquare className="h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <Square className="h-5 w-5 shrink-0 text-slate-400" />
                )}
                <span className={isChecked ? 'font-medium line-through decoration-emerald-500/60' : ''}>
                  {doc}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
