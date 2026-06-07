import { type SchemaTypeDefinition } from 'sanity';
import { customer } from './customerType';
import { category } from './categoryType';
import { product } from './productType';
import { order } from './orderType';

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [customer, category, product, order],
};
