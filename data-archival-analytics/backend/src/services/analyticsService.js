import { pool } from '../config/db.js';

function getDateFilter(startDate, endDate, tableAlias = '') {
  const prefix = tableAlias ? `${tableAlias}.` : '';
  const conditions = [];
  const values = [];

  if (startDate) {
    values.push(startDate);
    conditions.push(`${prefix}order_date >= $${values.length}`);
  }

  if (endDate) {
    values.push(endDate);
    conditions.push(`${prefix}order_date <= $${values.length}`);
  }

  return {
    where: conditions.length ? `WHERE ${conditions.join(' AND ')}` : '',
    values,
  };
}

export async function getOrdersPerDay({ startDate, endDate, page, limit }) {
  const dateFilter = getDateFilter(startDate, endDate);
  const offsetValue = (Number(page) - 1) * Number(limit);
  const limitIndex = dateFilter.values.length + 1;
  const offsetIndex = dateFilter.values.length + 2;

  const query = `
    SELECT DATE(order_date) AS order_day, COUNT(*)::int AS total_orders
    FROM orders
    ${dateFilter.where}
    GROUP BY DATE(order_date)
    ORDER BY order_day DESC
    LIMIT $${limitIndex} OFFSET $${offsetIndex};
  `;

  const { rows } = await pool.query(query, [...dateFilter.values, Number(limit), offsetValue]);
  return rows;
}

export async function getRevenuePerStore({ startDate, endDate, page, limit }) {
  const dateFilter = getDateFilter(startDate, endDate);
  const offsetValue = (Number(page) - 1) * Number(limit);
  const limitIndex = dateFilter.values.length + 1;
  const offsetIndex = dateFilter.values.length + 2;

  const query = `
    SELECT store_id, store_name, ROUND(SUM(total_amount)::numeric, 2) AS total_revenue
    FROM orders
    ${dateFilter.where}
    GROUP BY store_id, store_name
    ORDER BY total_revenue DESC
    LIMIT $${limitIndex} OFFSET $${offsetIndex};
  `;

  const { rows } = await pool.query(query, [...dateFilter.values, Number(limit), offsetValue]);
  return rows;
}

export async function getTopSellingItems({ startDate, endDate }) {
  const dateFilter = getDateFilter(startDate, endDate);
  const query = `
    SELECT item_id, item_name,
           SUM(quantity)::int AS total_quantity_sold,
           ROUND(SUM(total_amount)::numeric, 2) AS total_sales
    FROM orders
    ${dateFilter.where}
    GROUP BY item_id, item_name
    ORDER BY total_quantity_sold DESC, total_sales DESC
    LIMIT 5;
  `;

  const { rows } = await pool.query(query, dateFilter.values);
  return rows;
}

export async function getDashboardSummary() {
  const query = `
    SELECT
      (SELECT COUNT(*)::int FROM orders) AS active_orders,
      (SELECT COUNT(*)::int FROM orders_archive) AS archived_orders,
      (SELECT ROUND(COALESCE(SUM(total_amount), 0)::numeric, 2) FROM orders) AS active_revenue,
      (SELECT ROUND(COALESCE(SUM(total_amount), 0)::numeric, 2) FROM orders_archive) AS archived_revenue,
      (SELECT COUNT(DISTINCT store_id)::int FROM orders) AS total_stores,
      (SELECT COUNT(*)::int FROM orders WHERE order_date < NOW() - INTERVAL '30 days') AS eligible_for_archive,
      (SELECT MAX(order_date) FROM orders) AS latest_order_date,
      (SELECT MIN(order_date) FROM orders) AS oldest_order_date;
  `;
  const { rows } = await pool.query(query);
  return rows[0];
}

export async function getRecentOrders({ table = 'orders', limit = 10 }) {
  const allowedTables = ['orders', 'orders_archive'];
  const safeTable = allowedTables.includes(table) ? table : 'orders';
  const safeLimit = Math.min(Math.max(Number(limit) || 10, 1), 50);

  const query = `
    SELECT id, store_name, item_name, quantity, unit_price, total_amount, order_date, customer_email
    FROM ${safeTable}
    ORDER BY order_date DESC
    LIMIT $1;
  `;

  const { rows } = await pool.query(query, [safeLimit]);
  return rows;
}

export async function getAnalyticsOverview(filters) {
  const [summary, ordersPerDay, revenuePerStore, topSellingItems, recentOrders, recentArchivedOrders] = await Promise.all([
    getDashboardSummary(),
    getOrdersPerDay({ ...filters, page: 1, limit: 30 }),
    getRevenuePerStore({ ...filters, page: 1, limit: 10 }),
    getTopSellingItems(filters),
    getRecentOrders({ table: 'orders', limit: 8 }),
    getRecentOrders({ table: 'orders_archive', limit: 8 }),
  ]);

  return {
    summary,
    ordersPerDay,
    revenuePerStore,
    topSellingItems,
    recentOrders,
    recentArchivedOrders,
  };
}
