import { ShieldCheck } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-16 bg-[#0B1F3A] text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 text-white">
            <ShieldCheck className="h-5 w-5 text-[#FF9933]" />
            <span className="text-base font-bold tracking-tight">Circulara</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            Unified digital portal for citizen certificates, civic filings, and
            transparent public service delivery.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white">Citizen Services</h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-400">
            <li><a href="#services" className="hover:text-white">Identity &amp; Certificates</a></li>
            <li><a href="#services" className="hover:text-white">Property &amp; Land Records</a></li>
            <li><a href="#services" className="hover:text-white">Business Licensing</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white">Support</h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-400">
            <li><a href="#track" className="hover:text-white">Track Application</a></li>
            <li><a href="#notices" className="hover:text-white">Circulars &amp; Gazettes</a></li>
            <li><a href="#help" className="hover:text-white">Grievance Redressal</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white">Contact</h4>
          <p className="mt-3 text-sm text-slate-400">
            Toll-Free: 1800-11-2026
            <br />
            support@circulara.gov.in
            <br />
            Mon–Sat, 9:00 AM – 6:00 PM
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-4 text-xs text-slate-400 sm:flex-row">
          <span>© 2026 Circulara Digital Governance Portal. All rights reserved.</span>
          <span className="text-[#FF9933]">WCAG 2.1 AA Compliant</span>
        </div>
      </div>
    </footer>
  );
}
