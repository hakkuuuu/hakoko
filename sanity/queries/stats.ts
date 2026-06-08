import { defineQuery } from 'next-sanity';

// get order statistics
export const ORDER_STATS_QUERY = defineQuery(`{
  "totalOrders": count(*[_type == "order"]),
  "totalRevenue": sum(*[_type == "order"].total),
  "pendingOrders": count(*[_type == "order" && status == "pending"]),
  "completedOrders": count(*[_type == "order" && status == "completed"]),
  "totalCustomers": count(*[_type == "customer"]),
  "totalProducts": count(*[_type == "product"])
}`);
