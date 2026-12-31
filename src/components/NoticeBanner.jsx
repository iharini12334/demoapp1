import { Megaphone } from 'lucide-react';

export function NoticeBanner({ title, message }) {
  return (
    <div className="rounded-xl border border-[#FF9933]/40 border-l-4 border-l-[#FF9933] bg-amber-50/60 px-5 py-4">
      <div className="flex items-start gap-3">
        <Megaphone className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]" />
        <div>
          <p className="text-sm font-semibold text-[#0B1F3A]">{title}</p>
          <p className="mt-0.5 text-sm text-slate-700">{message}</p>
        </div>
      </div>
    </div>
  );
}
