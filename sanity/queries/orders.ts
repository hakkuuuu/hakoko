import { defineQuery } from 'next-sanity';

// get orders by Clerk user ID. used on orders page
export const ORDERS_BY_USER_QUERY =
  defineQuery(`*[_type == "order"] && clerkUserId == $clerkUserId ] | order(_createdAt desc) {
  _id,
  orderNumber,
  total,
  status,
  createdAt
  "itemCount": count(items),
  "itemNames": items[]->product->name
  "itemImages": items[]->product->image[0].asset->url
}`);

// get single order by ID with full details. used on order details page
export const ORDER_BY_ID_QUERY =
  defineQuery(`*[_type == "order" && _id == $orderId][0] {
  _id,
  orderNumber,
  clerkUserId,
  email,
  items[] {
  _key,
  quantity,
  priceAtPurchase,
  product-> {
    _id,
    name,
    "slug": slug.current,
    image[]{asset->{_id, url}, hotspot}
    }
  },
  total,
  status,
  adress{
    name,
    street,
    city,
    postalCode,
    country
  },
  stripePaymentId,
  createdAt
}`);

// get recent orders for admin dashboard
export const RECENT_ORDERS_QUERY =
  defineQuery(`*[_type == "order"] | order(_createdAt desc) [0...$limit] {
  _id,
  orderNumber,
  email,
  total,
  status,
  createdAt
}`);

// check if order with given payment ID exists. used to prevent duplicate orders on webhook
export const ORDER_BY_STRIPE_PAYMENT_ID_QUERY = defineQuery(
  `*[_type == "order" && stripePaymentId == $paymentId][0] {_id}`,
);
