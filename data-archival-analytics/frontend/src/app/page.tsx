'use client';

import { ArchiveButton } from '@/components/ArchiveButton';
import { BackendResultPanel } from '@/components/BackendResultPanel';
import { AnalyticsCharts } from '@/components/Charts';
import { DateFilters } from '@/components/DateFilters';
import { OrderTables } from '@/components/OrderTables';
import { StatCard } from '@/components/StatCard';
import { fetcher } from '@/lib/api';
import { useFilterStore } from '@/lib/store';
import { AnalyticsOverview } from '@/types/analytics';
import { useQuery } from '@tanstack/react-query';

function buildQuery(startDate: string, endDate: string) {
  const params = new URLSearchParams({ limit: '30' });
  if (startDate) params.set('startDate', startDate);
  if (endDate) params.set('endDate', endDate);
  return params.toString();
}

function formatDate(value?: string | null) {
  if (!value) return 'No data';
  return new Date(value).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

export default function Home() {
  const { startDate, endDate } = useFilterStore();
  const query = buildQuery(startDate, endDate);
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['analytics-overview', query],
    queryFn: () => fetcher<AnalyticsOverview>(`/analytics/overview?${query}`),
  });

  const summary = data?.summary;

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 px-4 py-8 md:px-8">
      <section className="mx-auto max-w-7xl space-y-8">
        <header className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-950 p-6 text-white shadow-soft md:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-emerald-300">Full Stack Developer Assessment</p>
              <h1 className="mt-3 text-4xl font-black tracking-tight md:text-6xl">Data Archival & Analytics</h1>
              <p className="mt-4 max-w-3xl text-slate-300">Professional dashboard with PostgreSQL archival, optimized indexes, GROUP BY analytics, live backend result preview, and dynamic Next.js frontend.</p>
            </div>
            <button className="rounded-2xl bg-white px-5 py-3 text-sm font-bold text-slate-950" onClick={() => refetch()}>
              Refresh Dashboard
            </button>
          </div>
          <div className="mt-6 grid gap-3 text-sm text-slate-300 md:grid-cols-3">
            <div className="rounded-2xl bg-white/10 p-4">Backend: Express REST API</div>
            <div className="rounded-2xl bg-white/10 p-4">Database: PostgreSQL + indexes</div>
            <div className="rounded-2xl bg-white/10 p-4">Frontend: Next.js + React Query</div>
          </div>
        </header>

        {isError && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
            Backend is not connected. Start backend first, then check NEXT_PUBLIC_API_URL in frontend/.env.local.
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-4">
          <StatCard title="Active Orders" value={isLoading ? '...' : summary?.active_orders ?? 0} subtitle="orders table" />
          <StatCard title="Archived Orders" value={isLoading ? '...' : summary?.archived_orders ?? 0} subtitle="orders_archive table" />
          <StatCard title="Active Revenue" value={isLoading ? '...' : `₹${Number(summary?.active_revenue || 0).toLocaleString('en-IN')}`} subtitle="current orders" />
          <StatCard title="Ready to Archive" value={isLoading ? '...' : summary?.eligible_for_archive ?? 0} subtitle="older than 30 days" />
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <StatCard title="Archived Revenue" value={isLoading ? '...' : `₹${Number(summary?.archived_revenue || 0).toLocaleString('en-IN')}`} subtitle="archive value" />
          <StatCard title="Stores" value={isLoading ? '...' : summary?.total_stores ?? 0} subtitle="unique stores" />
          <StatCard title="Order Date Range" value={`${formatDate(summary?.oldest_order_date)} → ${formatDate(summary?.latest_order_date)}`} subtitle="active orders" />
        </div>

        <ArchiveButton />
        <DateFilters />
        <AnalyticsCharts
          loading={isLoading}
          ordersPerDay={data?.ordersPerDay || []}
          revenuePerStore={data?.revenuePerStore || []}
          topSellingItems={data?.topSellingItems || []}
        />
        <OrderTables activeRows={data?.recentOrders || []} archivedRows={data?.recentArchivedOrders || []} />
        <BackendResultPanel data={data} />
      </section>
    </main>
  );
}
