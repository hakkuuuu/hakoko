export const COLORS = [
  { title: 'Black', value: 'black' },
  { title: 'White', value: 'white' },
  { title: 'Gray', value: 'gray' },
  { title: 'Red', value: 'red' },
  { title: 'Orange', value: 'orange' },
  { title: 'Yellow', value: 'yellow' },
  { title: 'Green', value: 'green' },
  { title: 'Blue', value: 'blue' },
  { title: 'Navy', value: 'navy' },
  { title: 'Purple', value: 'purple' },
  { title: 'Pink', value: 'pink' },
  { title: 'Brown', value: 'brown' },
  { title: 'Beige', value: 'beige' },
  { title: 'Gold', value: 'gold' },
  { title: 'Silver', value: 'silver' },
] as const;

export const MATERIALS = [
  { title: 'Cotton', value: 'cotton' },
  { title: 'Polyester', value: 'polyester' },
  { title: 'Linen', value: 'linen' },
  { title: 'Wool', value: 'wool' },
  { title: 'Silk', value: 'silk' },
  { title: 'Leather', value: 'leather' },
  { title: 'Denim', value: 'denim' },
  { title: 'Nylon', value: 'nylon' },
  { title: 'Spandex', value: 'spandex' },
  { title: 'Velvet', value: 'velvet' },
  { title: 'Canvas', value: 'canvas' },
  { title: 'Suede', value: 'suede' },
  { title: 'Rubber', value: 'rubber' },
  { title: 'Metal', value: 'metal' },
  { title: 'Wood', value: 'wood' },
  { title: 'Ceramic', value: 'ceramic' },
  { title: 'Plastic', value: 'plastic' },
  { title: 'Glass', value: 'glass' },
] as const;

export const SORT_OPTIONS = [
  { title: 'Newest First', value: 'createdAt_desc' },
  { title: 'Oldest First', value: 'createdAt_asc' },
  { title: 'Price: Low to High', value: 'price_asc' },
  { title: 'Price: High to Low', value: 'price_desc' },
  { title: 'Name: A to Z', value: 'name_asc' },
  { title: 'Name: Z to A', value: 'name_desc' },
  { title: 'Best Selling', value: 'best_selling' },
  { title: 'Most Popular', value: 'most_popular' },
] as const;

// Derived types
export type ColorValue = (typeof COLORS)[number]['value'];
export type MaterialValue = (typeof MATERIALS)[number]['value'];
export type SortOptionValue = (typeof SORT_OPTIONS)[number]['value'];
