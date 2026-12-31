import { useState } from 'react';
import {
  Building2,
  FileText,
  HeartHandshake,
  IdCard,
  Landmark,
  Scale,
  Search,
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { ServiceCard } from '../components/ServiceCard';
import { NoticeBanner } from '../components/NoticeBanner';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const SERVICES = [
  {
    id: 'birth-cert',
    icon: FileText,
    category: 'Civil Registry',
    title: 'Birth & Death Certificates',
    description:
      'Apply for digitally signed birth or death certificates and request corrections online.',
    eta: '3–5 Business Days',
  },
  {
    id: 'id-card',
    icon: IdCard,
    category: 'Identity',
    title: 'Citizen ID & Address Update',
    description:
      'Update residential address, mobile number, or download your verified digital ID card.',
    eta: '24–48 Hours',
  },
  {
    id: 'property-tax',
    icon: Building2,
    category: 'Municipal',
    title: 'Property Tax & Land Records',
    description:
      'View assessed property tax, pay dues securely, and download certified land extracts.',
    eta: 'Instant Receipt',
  },
  {
    id: 'business-license',
    icon: Landmark,
    category: 'Commerce',
    title: 'Trade & Business Licensing',
    description:
      'Register new local businesses, renew trade permits, and track inspection status.',
    eta: '7 Business Days',
  },
  {
    id: 'legal-aid',
    icon: Scale,
    category: 'Justice',
    title: 'Grievance & Legal Aid',
    description:
      'File public service grievances, request RTI records, or apply for citizen legal aid.',
    eta: '15 Business Days',
  },
  {
    id: 'welfare',
    icon: HeartHandshake,
    category: 'Welfare',
    title: 'Social Welfare & Pensions',
    description:
      'Check eligibility, submit pension life certificates, and track benefit disbursements.',
    eta: '5–7 Business Days',
  },
];

const APPLICATIONS = [
  {
    id: 'APP-2026-1042',
    title: 'Birth Certificate Renewal',
    department: 'Civil Registry',
    status: 'In Review',
    updated: 'Dec 30, 2026',
  },
  {
    id: 'APP-2026-0981',
    title: 'Property Tax Assessment',
    department: 'Municipal',
    status: 'Approved',
    updated: 'Dec 24, 2026',
  },
];

export function Home() {
  useDocumentTitle('Circulara — Citizen Services Portal');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [query, setQuery] = useState('');

  const filteredServices = SERVICES.filter(
    (service) =>
      service.title.toLowerCase().includes(query.toLowerCase()) ||
      service.category.toLowerCase().includes(query.toLowerCase())
  );

  const categories = [...new Set(SERVICES.map((s) => s.category))];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />

      {activeTab === 'dashboard' && (
        <section className="bg-[#0B1F3A] text-white">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:py-16">
            <Badge variant="saffron" className="bg-[#FF9933]/20 text-[#FF9933]">
              Unified Public Service Delivery
            </Badge>
            <h1 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
              Fast, transparent government services for every citizen.
            </h1>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-300">
              Access verified certificates, pay municipal dues, and track
              applications in real time from one secure portal.
            </p>

            <div className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search services (e.g. Property Tax, Identity)..."
                  className="w-full rounded-lg border border-white/15 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#FF9933] focus:outline-none"
                />
              </div>
              <Button variant="primary" size="md" onClick={() => setActiveTab('explore')}>
                Explore All
              </Button>
            </div>
          </div>
        </section>
      )}

      <main className="mx-auto max-w-6xl space-y-10 px-5 py-10">
        {(activeTab === 'dashboard' || activeTab === 'explore') && (
          <>
            {activeTab === 'dashboard' && (
              <NoticeBanner
                title="Public Notice: Digital Signature Migration"
                message="All municipal and civil registry certificates issued after January 1, 2027 include QR-verifiable digital signatures."
              />
            )}

            <section>
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-[#0B1F3A]">
                    {activeTab === 'explore' ? 'Explore Services' : 'Citizen Services'}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Select a department service below to begin your online application.
                  </p>
                </div>
                <span className="text-xs font-medium text-slate-500">
                  Showing {filteredServices.length} of {SERVICES.length} services
                </span>
              </div>

              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredServices.map((service) => (
                  <ServiceCard
                    key={service.id}
                    icon={service.icon}
                    category={service.category}
                    title={service.title}
                    description={service.description}
                    eta={service.eta}
                    onSelect={() => setActiveTab('progress')}
                  />
                ))}
              </div>
            </section>
          </>
        )}

        {activeTab === 'categories' && (
          <section>
            <h2 className="text-2xl font-bold tracking-tight text-[#0B1F3A]">
              Service Categories
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Browse public services organized by government department.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setQuery(category);
                    setActiveTab('explore');
                  }}
                  className="rounded-xl border border-slate-200 bg-white p-6 text-left shadow-xs transition-all hover:border-[#0B1F3A]/40 hover:shadow-md cursor-pointer"
                >
                  <Badge variant="saffron">{category}</Badge>
                  <p className="mt-3 text-base font-semibold text-[#0B1F3A]">
                    {category} Department
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    View available online filings and certificates.
                  </p>
                </button>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'saved' && (
          <section>
            <h2 className="text-2xl font-bold tracking-tight text-[#0B1F3A]">
              Saved Services
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Quick access to your bookmarked government services.
            </p>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.slice(0, 2).map((service) => (
                <ServiceCard
                  key={service.id}
                  icon={service.icon}
                  category={service.category}
                  title={service.title}
                  description={service.description}
                  eta={service.eta}
                  onSelect={() => setActiveTab('progress')}
                />
              ))}
            </div>
          </section>
        )}

        {activeTab === 'progress' && (
          <section>
            <h2 className="text-2xl font-bold tracking-tight text-[#0B1F3A]">
              My Progress
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Track the real-time status of your submitted applications.
            </p>
            <div className="mt-6 space-y-4">
              {APPLICATIONS.map((app) => (
                <div
                  key={app.id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center"
                >
                  <div>
                    <span className="text-xs font-semibold text-slate-500">
                      {app.id} • {app.department}
                    </span>
                    <h3 className="mt-1 text-base font-semibold text-[#0B1F3A]">
                      {app.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Last updated: {app.updated}
                    </p>
                  </div>
                  <Badge variant={app.status === 'Approved' ? 'success' : 'saffron'}>
                    {app.status}
                  </Badge>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'profile' && (
          <section className="max-w-2xl rounded-xl border border-slate-200 bg-white p-6">
            <Badge variant="navy">Verified Citizen</Badge>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#0B1F3A]">
              Citizen Profile
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Manage your verified identity details and notification preferences.
            </p>
            <div className="mt-6 grid gap-4 border-t border-slate-100 pt-5 text-sm sm:grid-cols-2">
              <div>
                <span className="text-xs font-medium text-slate-500">Full Name</span>
                <p className="font-semibold text-[#0B1F3A]">Aarav Sharma</p>
              </div>
              <div>
                <span className="text-xs font-medium text-slate-500">Citizen ID</span>
                <p className="font-semibold text-[#0B1F3A]">CIR-9042-8810</p>
              </div>
              <div>
                <span className="text-xs font-medium text-slate-500">Email</span>
                <p className="font-semibold text-[#0B1F3A]">aarav.sharma@example.in</p>
              </div>
              <div>
                <span className="text-xs font-medium text-slate-500">District</span>
                <p className="font-semibold text-[#0B1F3A]">Central Metro</p>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
