'use client';

import { OrdersPerDay, RevenuePerStore, TopSellingItem } from '@/types/analytics';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export function AnalyticsCharts({
  ordersPerDay,
  revenuePerStore,
  topSellingItems,
  loading = false,
}: {
  ordersPerDay: OrdersPerDay[];
  revenuePerStore: RevenuePerStore[];
  topSellingItems: TopSellingItem[];
  loading?: boolean;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ChartCard title="Orders Per Day" subtitle="GROUP BY DATE(order_date)" loading={loading}>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={ordersPerDay.map((row) => ({ ...row, order_day: new Date(row.order_day).toLocaleDateString('en-IN') })).reverse()}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="order_day" tick={{ fontSize: 12 }} />
            <YAxis />
            <Tooltip />
            <Bar dataKey="total_orders" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Revenue Per Store" subtitle="GROUP BY store_id, store_name" loading={loading}>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={revenuePerStore.map((row) => ({ ...row, total_revenue: Number(row.total_revenue) }))}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="store_name" tick={{ fontSize: 12 }} />
            <YAxis />
            <Tooltip formatter={(value) => `₹${Number(value).toLocaleString('en-IN')}`} />
            <Bar dataKey="total_revenue" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <div className="card lg:col-span-2">
        <div className="mb-4 flex flex-col gap-1 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-lg font-bold">Top 5 Selling Items</h2>
            <p className="text-sm text-slate-500">Aggregated by item with quantity and sales value.</p>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">LIMIT 5</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 text-slate-600">
              <tr><th className="p-3">Rank</th><th className="p-3">Item</th><th className="p-3">Quantity Sold</th><th className="p-3">Total Sales</th></tr>
            </thead>
            <tbody>
              {topSellingItems.length === 0 ? (
                <tr><td className="p-4 text-slate-500" colSpan={4}>No item records found.</td></tr>
              ) : topSellingItems.map((item, index) => (
                <tr key={`${item.item_id}-${item.item_name}`} className="border-b border-slate-100 last:border-0">
                  <td className="p-3 font-bold">#{index + 1}</td>
                  <td className="p-3 font-medium">{item.item_name}</td>
                  <td className="p-3">{item.total_quantity_sold}</td>
                  <td className="p-3">₹{Number(item.total_sales).toLocaleString('en-IN')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function ChartCard({ title, subtitle, loading, children }: { title: string; subtitle: string; loading: boolean; children: React.ReactNode }) {
  return (
    <div className="card">
      <div className="mb-4">
        <h2 className="text-lg font-bold">{title}</h2>
        <p className="text-sm text-slate-500">{subtitle}</p>
      </div>
      {loading ? <p className="text-sm text-slate-500">Loading backend analytics...</p> : children}
    </div>
  );
}
