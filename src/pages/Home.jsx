import { useState } from 'react';
import {
  Briefcase,
  GraduationCap,
  HandHeart,
  HeartPulse,
  Landmark,
  Receipt,
  Sprout,
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Badge } from '../components/Badge';
import { ServiceCard } from '../components/ServiceCard';
import { CircularArchive } from '../components/CircularArchive';
import { CircularDetail } from '../components/CircularDetail';
import { DashboardView } from '../components/DashboardView';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const SERVICES = [
  {
    id: 'education-scholarships',
    icon: GraduationCap,
    category: 'Education',
    title: 'Scholarships & Academic Records',
    description:
      'Apply for state scholarships, verify school leaving certificates, and check exam portals.',
    eta: '5–7 Business Days',
  },
  {
    id: 'employment-exchange',
    icon: Briefcase,
    category: 'Employment',
    title: 'Employment Exchange & Skill Portal',
    description:
      'Register as a job seeker, renew employment cards, and enroll in skill programs.',
    eta: '24–48 Hours',
  },
  {
    id: 'revenue-land',
    icon: Receipt,
    category: 'Revenue',
    title: 'Land Records & Revenue Dues',
    description:
      'Download certified land extracts, pay property revenue, and track mutation requests.',
    eta: 'Instant Receipt',
  },
  {
    id: 'health-card',
    icon: HeartPulse,
    category: 'Health',
    title: 'Public Health & Immunization',
    description:
      'Download digital health cards, book clinic appointments, and access immunization records.',
    eta: 'Instant',
  },
  {
    id: 'public-welfare',
    icon: HandHeart,
    category: 'Public Welfare',
    title: 'Social Welfare & Pensions',
    description:
      'Check eligibility, submit pension life certificates, and track benefit disbursements.',
    eta: '5–7 Business Days',
  },
  {
    id: 'agriculture-subsidy',
    icon: Sprout,
    category: 'Agriculture',
    title: 'Farmer Subsidies & Crop Insurance',
    description:
      'Apply for seed/fertilizer subsidies, soil health cards, and crop insurance claims.',
    eta: '7 Business Days',
  },
  {
    id: 'general-admin',
    icon: Landmark,
    category: 'General Administration',
    title: 'Citizen Certificates & RTI Filings',
    description:
      'Request domicile/income certificates, file RTI applications, and submit public grievances.',
    eta: '3–5 Business Days',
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
  const [selectedCircular, setSelectedCircular] = useState(null);

  const filteredServices = SERVICES.filter(
    (service) =>
      service.title.toLowerCase().includes(query.toLowerCase()) ||
      service.category.toLowerCase().includes(query.toLowerCase())
  );

  const categories = [...new Set(SERVICES.map((s) => s.category))];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar
        activeTab={activeTab}
        onTabChange={(tab) => {
          setSelectedCircular(null);
          setActiveTab(tab);
        }}
      />

      {activeTab === 'dashboard' && (
        <DashboardView
          query={query}
          onQueryChange={setQuery}
          onExplore={() => setActiveTab('explore')}
          onSelectCategory={(category) => {
            setQuery(category);
            setActiveTab('explore');
          }}
          onViewProgress={() => setActiveTab('progress')}
        />
      )}

      <main className="mx-auto max-w-6xl space-y-10 px-5 py-10">
        {activeTab === 'explore' && (
          selectedCircular ? (
            <CircularDetail
              circular={selectedCircular}
              onBack={() => setSelectedCircular(null)}
            />
          ) : (
            <div className="space-y-12">
              <CircularArchive
                query={query}
                onSelectCircular={(item) => setSelectedCircular(item)}
              />

            <section>
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-[#0B1F3A]">
                    Explore Services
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
            </div>
          )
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
