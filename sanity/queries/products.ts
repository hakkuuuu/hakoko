import { defineQuery } from 'next-sanity';

// get all products
export const ALL_PRODUCTS_QUERY =
  defineQuery(`*[_type == "product"] | order(name asc) {
  _id,
  name,
  "slug": slug.current,
  sku,
  price,
  compareAtPrice,
  "image": image{asset->{_id, url}, hotspot},
  category->{_id, title},
  _createdAt
}`);

// get product by slug
export const PRODUCT_BY_SLUG_QUERY =
  defineQuery(`*[_type == "product" && slug.current == $slug][0] {
  _id,
  name,
  "slug": slug.current,
  sku,
  description,
  price,
  compareAtPrice,
  "image": image{asset->{_id, url}, hotspot},
  "gallery": gallery[]{asset->{_id, url}, hotspot},
  category->{_id, title},
  _createdAt
}`);
