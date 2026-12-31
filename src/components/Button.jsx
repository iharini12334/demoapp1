export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

  const variants = {
    primary:
      'bg-[#FF9933] text-[#0B1F3A] hover:bg-[#F08822] focus:ring-[#FF9933]',
    secondary:
      'bg-[#0B1F3A] text-white hover:bg-[#16335B] focus:ring-[#0B1F3A]',
    outline:
      'border border-slate-300 bg-white text-[#0B1F3A] hover:bg-slate-50 focus:ring-[#0B1F3A]',
    ghost: 'text-[#0B1F3A] hover:bg-slate-100 focus:ring-slate-300',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
