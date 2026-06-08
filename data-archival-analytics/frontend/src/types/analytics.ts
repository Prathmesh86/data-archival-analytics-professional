export type Summary = {
  active_orders: number;
  archived_orders: number;
  active_revenue: string;
  archived_revenue: string;
  total_stores: number;
  eligible_for_archive: number;
  latest_order_date: string | null;
  oldest_order_date: string | null;
};

export type OrdersPerDay = { order_day: string; total_orders: number };
export type RevenuePerStore = { store_id: number; store_name: string; total_revenue: string };
export type TopSellingItem = { item_id: number; item_name: string; total_quantity_sold: number; total_sales: string };

export type RecentOrder = {
  id: number;
  store_name: string;
  item_name: string;
  quantity: number;
  unit_price: string;
  total_amount: string;
  order_date: string;
  customer_email: string | null;
};

export type AnalyticsOverview = {
  summary: Summary;
  ordersPerDay: OrdersPerDay[];
  revenuePerStore: RevenuePerStore[];
  topSellingItems: TopSellingItem[];
  recentOrders: RecentOrder[];
  recentArchivedOrders: RecentOrder[];
};
