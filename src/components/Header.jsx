import { Compass } from 'lucide-react';

export function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center gap-2 px-5 py-4">
        <Compass className="h-5 w-5 text-blue-600" />
        <span className="text-lg font-bold tracking-tight text-slate-900">
          Circulara
        </span>
      </div>
    </header>
  );
}
