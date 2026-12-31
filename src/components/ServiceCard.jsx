import { ArrowRight, Clock } from 'lucide-react';
import { Badge } from './Badge';

export function ServiceCard({
  icon: Icon,
  category,
  title,
  description,
  eta,
  onSelect,
}) {
  return (
    <article className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#0B1F3A]/30 hover:shadow-md">
      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#0B1F3A] text-[#FF9933]">
            {Icon && <Icon className="h-5 w-5" />}
          </div>
          {category && <Badge variant="saffron">{category}</Badge>}
        </div>

        <h3 className="mt-4 text-lg font-semibold text-[#0B1F3A]">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {description}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
          <Clock className="h-3.5 w-3.5 text-slate-400" />
          {eta}
        </span>
        <button
          type="button"
          onClick={onSelect}
          className="inline-flex items-center gap-1 text-sm font-semibold text-[#0B1F3A] transition-colors group-hover:text-[#D97706] cursor-pointer"
        >
          Apply Now
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
    </article>
  );
}
