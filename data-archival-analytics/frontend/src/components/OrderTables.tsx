'use client';

import { RecentOrder } from '@/types/analytics';

function formatDate(value: string) {
  return new Date(value).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

function OrdersTable({ title, subtitle, rows }: { title: string; subtitle: string; rows: RecentOrder[] }) {
  return (
    <div className="card">
      <div className="mb-4">
        <h2 className="text-lg font-bold">{title}</h2>
        <p className="text-sm text-slate-500">{subtitle}</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100 text-xs uppercase text-slate-500">
            <tr>
              <th className="p-3">Order ID</th>
              <th className="p-3">Store</th>
              <th className="p-3">Item</th>
              <th className="p-3">Qty</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr><td className="p-4 text-slate-500" colSpan={6}>No records found.</td></tr>
            ) : rows.map((row) => (
              <tr key={`${title}-${row.id}`} className="border-b border-slate-100 last:border-0">
                <td className="p-3 font-semibold text-slate-700">#{row.id}</td>
                <td className="p-3">{row.store_name}</td>
                <td className="p-3">{row.item_name}</td>
                <td className="p-3">{row.quantity}</td>
                <td className="p-3">₹{Number(row.total_amount).toLocaleString('en-IN')}</td>
                <td className="p-3">{formatDate(row.order_date)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function OrderTables({ activeRows, archivedRows }: { activeRows: RecentOrder[]; archivedRows: RecentOrder[] }) {
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <OrdersTable title="Latest Active Orders" subtitle="Live records from orders table" rows={activeRows} />
      <OrdersTable title="Latest Archived Orders" subtitle="Live records from orders_archive table" rows={archivedRows} />
    </div>
  );
}
