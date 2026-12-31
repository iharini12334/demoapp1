import { useState } from 'react';
import {
  Bookmark,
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
import { ProgressTracker } from '../components/ProgressTracker';
import { ProfileView } from '../components/ProfileView';
import { ActivityHistory } from '../components/ActivityHistory';
import { SettingsView } from '../components/SettingsView';
import { AnalyticsView } from '../components/AnalyticsView';
import { SupportView } from '../components/SupportView';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLocalStorage } from '../hooks/useLocalStorage';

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
  const [bookmarkedCirculars, setBookmarkedCirculars] = useLocalStorage('circulara_bookmarks', [
    {
      code: 'CIR-2026/412',
      title: 'QR-Verifiable Digital Birth & Death Certificates',
      department: 'General Admin',
      date: 'Dec 28, 2026',
      status: 'Active',
    },
  ]);

  const bookmarkedCodes = bookmarkedCirculars.map((c) => c.code);

  const [activities, setActivities] = useLocalStorage('circulara_activity_history', [
    {
      id: 'act-1',
      type: 'view',
      title: 'QR-Verifiable Digital Birth & Death Certificates',
      time: 'Just now',
    },
  ]);

  const recordActivity = (type, title) => {
    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        type,
        title,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
      ...prev.slice(0, 19),
    ]);
  };

  const toggleBookmark = (circular) => {
    const exists = bookmarkedCirculars.some((item) => item.code === circular.code);
    setBookmarkedCirculars((prev) =>
      exists
        ? prev.filter((item) => item.code !== circular.code)
        : [...prev, circular]
    );
    recordActivity('bookmark', `${exists ? 'Removed' : 'Saved'} ${circular.title}`);
  };

  const filteredServices = SERVICES.filter(
    (service) =>
      service.title.toLowerCase().includes(query.toLowerCase()) ||
      service.category.toLowerCase().includes(query.toLowerCase())
  );

  const categories = [...new Set(SERVICES.map((s) => s.category))];

  const [notifications, setNotifications] = useState([
    {
      id: 'notif-1',
      type: 'circular',
      title: 'New Circular: Digital Birth Certificate Issuance',
      message: 'CIR/2026/REV/042 published by Revenue & Civil Registration.',
      time: '10m ago',
      read: false,
      targetTab: 'explore',
    },
    {
      id: 'notif-2',
      type: 'update',
      title: 'Important Update: PM-KISAN e-KYC Deadline Extended',
      message: 'Beneficiaries have until 31 Jan 2027 to complete biometric verification.',
      time: '2h ago',
      read: false,
      targetTab: 'explore',
    },
    {
      id: 'notif-3',
      type: 'reminder',
      title: 'Saved Procedure Reminder: Scholarship Renewal',
      message: 'Your saved procedure is currently In Progress. Upload income proof.',
      time: '1d ago',
      read: false,
      targetTab: 'progress',
    },
  ]);

  const handleMarkNotificationRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleMarkAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleDismissNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const handleSelectNotification = (item) => {
    handleMarkNotificationRead(item.id);
    setSelectedCircular(null);
    if (item.targetTab) setActiveTab(item.targetTab);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar
        activeTab={activeTab}
        onTabChange={(tab) => {
          setSelectedCircular(null);
          setActiveTab(tab);
        }}
        notifications={notifications}
        onMarkNotificationRead={handleMarkNotificationRead}
        onMarkAllNotificationsRead={handleMarkAllNotificationsRead}
        onDismissNotification={handleDismissNotification}
        onSelectNotification={handleSelectNotification}
      />

      {activeTab === 'dashboard' && (
        <>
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
          <div className="mx-auto max-w-6xl px-5 pb-10">
            <AnalyticsView />
          </div>
        </>
      )}

      <main className="mx-auto max-w-6xl space-y-10 px-5 py-10">
        {activeTab === 'explore' && (
          selectedCircular ? (
            <CircularDetail
              circular={selectedCircular}
              onBack={() => setSelectedCircular(null)}
              isBookmarked={bookmarkedCodes.includes(selectedCircular.code)}
              onToggleBookmark={toggleBookmark}
            />
          ) : (
            <div className="space-y-12">
              <CircularArchive
                query={query}
                onSelectCircular={(item) => setSelectedCircular(item)}
                bookmarkedCodes={bookmarkedCodes}
                onToggleBookmark={toggleBookmark}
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
              Saved Circulars
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Quick access to your bookmarked government circulars.
            </p>
            {bookmarkedCirculars.length > 0 ? (
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {bookmarkedCirculars.map((item) => (
                  <article
                    key={item.code}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant="navy">{item.department}</Badge>
                        <button
                          type="button"
                          onClick={() => toggleBookmark(item)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:text-red-700 cursor-pointer"
                        >
                          <Bookmark className="h-3.5 w-3.5 fill-[#FF9933] text-[#FF9933]" />
                          Remove
                        </button>
                      </div>
                      <h3 className="mt-3 text-base font-semibold text-[#0B1F3A]">
                        {item.title}
                      </h3>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
                      <span>{item.code}</span>
                      <span>{item.date}</span>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
                <p className="text-sm font-medium text-[#0B1F3A]">
                  No bookmarked circulars yet.
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Click the bookmark icon on any circular in Explore to save it here.
                </p>
              </div>
            )}
          </section>
        )}

        {activeTab === 'progress' && <ProgressTracker />}

        {activeTab === 'profile' && (
          <div className="space-y-6">
            <ProfileView
              savedCount={savedIds.length}
              procedureStatuses={procedureStatuses}
            />
            <ActivityHistory
              activities={activities}
              onClearHistory={() => setActivities([])}
            />
            <SettingsView />
            <SupportView />
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
