'use client';

import { AnalyticsOverview } from '@/types/analytics';

export function BackendResultPanel({ data }: { data?: AnalyticsOverview }) {
  const preview = data
    ? {
        success: true,
        message: 'Live response received from Express + PostgreSQL backend',
        data: {
          summary: data.summary,
          ordersPerDay: data.ordersPerDay.slice(0, 3),
          revenuePerStore: data.revenuePerStore.slice(0, 3),
          topSellingItems: data.topSellingItems,
        },
      }
    : { success: false, message: 'Waiting for backend response...' };

  return (
    <div className="card overflow-hidden bg-slate-950 text-slate-50">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-300">Backend Result Preview</p>
          <h2 className="mt-1 text-xl font-bold">API response shown directly on frontend</h2>
        </div>
        <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">GET /api/analytics/overview</span>
      </div>
      <pre className="mt-4 max-h-80 overflow-auto rounded-2xl bg-black/40 p-4 text-xs leading-relaxed text-slate-200">
        {JSON.stringify(preview, null, 2)}
      </pre>
    </div>
  );
}
