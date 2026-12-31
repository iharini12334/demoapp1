import { BarChart3 } from 'lucide-react';
import { BarChartCard } from './BarChartCard';

const DEPARTMENT_STATS = [
  { label: 'Revenue & Land', value: 18 },
  { label: 'Department of Education', value: 14 },
  { label: 'Health & Family Welfare', value: 11 },
  { label: 'Agriculture & Farmers', value: 9 },
  { label: 'Labour & Employment', value: 7 },
];

const CATEGORY_STATS = [
  { label: 'Revenue', value: 18 },
  { label: 'Education', value: 14 },
  { label: 'Health', value: 11 },
  { label: 'Agriculture', value: 9 },
  { label: 'Public Welfare', value: 8 },
];

const MONTHLY_ACTIVITY = [
  { label: 'Sep 2026', value: 24 },
  { label: 'Oct 2026', value: 31 },
  { label: 'Nov 2026', value: 28 },
  { label: 'Dec 2026', value: 39 },
];

export function AnalyticsView() {
  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2">
        <BarChart3 className="h-5 w-5 text-[#0B1F3A]" />
        <div>
          <h2 className="text-lg font-bold text-[#0B1F3A]">Portal Analytics</h2>
          <p className="text-xs text-slate-500">
            Demonstration circular statistics, department distribution, and monthly activity.
          </p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <BarChartCard
          title="Department Distribution"
          subtitle="Active circulars by department"
          items={DEPARTMENT_STATS}
          accentClass="bg-[#0B1F3A]"
        />
        <BarChartCard
          title="Category Breakdown"
          subtitle="Records grouped by service category"
          items={CATEGORY_STATS}
          accentClass="bg-[#FF9933]"
        />
        <BarChartCard
          title="Monthly Activity Report"
          subtitle="Circulars & updates published per month"
          items={MONTHLY_ACTIVITY}
          accentClass="bg-emerald-600"
        />
      </div>
    </section>
  );
}
