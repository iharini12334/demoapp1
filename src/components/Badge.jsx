export function Badge({ children, variant = 'neutral', className = '' }) {
  const variants = {
    neutral: 'bg-slate-100 text-slate-700',
    navy: 'bg-[#0B1F3A]/10 text-[#0B1F3A]',
    saffron: 'bg-[#FF9933]/15 text-[#B45309]',
    success: 'bg-emerald-50 text-emerald-700',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
