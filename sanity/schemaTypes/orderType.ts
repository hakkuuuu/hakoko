import { type SchemaTypeDefinition } from 'sanity';
import { BillIcon } from '@sanity/icons';
import { getOrderStatusList } from '../lib/constants/orderStatus';

export const order: SchemaTypeDefinition = {
  name: 'order',
  title: 'Order',
  type: 'document',
  icon: BillIcon,
  groups: [
    { name: 'details', title: 'Order Details', default: true },
    { name: 'customer', title: 'Customer Info' },
    { name: 'items', title: 'Items' },
    { name: 'payment', title: 'Payment' },
    { name: 'shipping', title: 'Shipping' },
    { name: 'meta', title: 'Meta' },
  ],
  fields: [
    // --- Order Details ---
    {
      name: 'orderNumber',
      title: 'Order Number',
      type: 'string',
      group: 'details',
      readOnly: true,
      description:
        'Auto-generated unique order identifier. Do not edit manually.',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'status',
      title: 'Status',
      type: 'string',
      group: 'details',
      description: 'Current fulfillment status of the order.',
      options: {
        list: getOrderStatusList(),
        layout: 'radio',
      },
      initialValue: 'pending',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'notes',
      title: 'Order Notes',
      type: 'text',
      group: 'details',
      description: 'Internal notes or special instructions from the customer.',
    },

    // --- Customer Info ---
    {
      name: 'customer',
      title: 'Customer',
      type: 'reference',
      to: [{ type: 'customer' }],
      group: 'customer',
      description: 'The customer who placed this order.',
      validation: (Rule) => Rule.required(),
    },

    // --- Items ---
    {
      name: 'items',
      title: 'Order Items',
      type: 'array',
      group: 'items',
      description: 'List of products included in this order.',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'product',
              title: 'Product',
              type: 'reference',
              to: [{ type: 'product' }],
              description: 'Reference to the purchased product.',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'quantity',
              title: 'Quantity',
              type: 'number',
              description: 'Number of units ordered.',
              validation: (Rule) => Rule.required().positive().integer(),
            },
            {
              name: 'unitPrice',
              title: 'Unit Price',
              type: 'number',
              readOnly: true,
              description:
                'Price per unit at the time of purchase. Locked after order is placed.',
              validation: (Rule) => Rule.required().positive(),
            },
          ],
          preview: {
            select: {
              title: 'product.name',
              quantity: 'quantity',
              price: 'unitPrice',
            },
            prepare({ title, quantity, price }) {
              return {
                title: title ?? 'Unknown product',
                subtitle: `Qty: ${quantity} × ₱${price}`,
              };
            },
          },
        },
      ],
      validation: (Rule) => Rule.required().min(1),
    },

    // --- Payment ---
    {
      name: 'paymentMethod',
      title: 'Payment Method',
      type: 'string',
      group: 'payment',
      description: 'Method used by the customer to pay for this order.',
      options: {
        list: [
          { title: 'Cash on Delivery', value: 'cod' },
          { title: 'GCash', value: 'gcash' },
          { title: 'Credit / Debit Card', value: 'card' },
          { title: 'Bank Transfer', value: 'bank_transfer' },
        ],
      },
    },
    {
      name: 'paymentStatus',
      title: 'Payment Status',
      type: 'string',
      group: 'payment',
      description: 'Indicates whether payment has been received or refunded.',
      options: {
        list: [
          { title: '💳 Paid', value: 'paid' },
          { title: '⏳ Unpaid', value: 'unpaid' },
          { title: '↩️ Refunded', value: 'refunded' },
        ],
        layout: 'radio',
      },
      initialValue: 'unpaid',
    },
    {
      name: 'subtotal',
      title: 'Subtotal',
      type: 'number',
      group: 'payment',
      readOnly: true,
      description:
        'Sum of all item prices before shipping and discounts. Calculated automatically.',
      validation: (Rule) => Rule.required().positive(),
    },
    {
      name: 'shippingFee',
      title: 'Shipping Fee',
      type: 'number',
      group: 'payment',
      description: 'Cost of shipping charged to the customer.',
      initialValue: 0,
      validation: (Rule) => Rule.required().min(0),
    },
    {
      name: 'discount',
      title: 'Discount',
      type: 'number',
      group: 'payment',
      description:
        'Total discount amount applied to this order (e.g. promo codes).',
      initialValue: 0,
      validation: (Rule) => Rule.min(0),
    },
    {
      name: 'total',
      title: 'Total',
      type: 'number',
      group: 'payment',
      readOnly: true,
      description:
        'Final amount charged: subtotal + shipping − discount. Calculated automatically.',
      validation: (Rule) => Rule.required().positive(),
    },

    // --- Shipping ---
    {
      name: 'shippingAddress',
      title: 'Shipping Address',
      type: 'object',
      group: 'shipping',
      description: 'Delivery address provided by the customer at checkout.',
      fields: [
        {
          name: 'street',
          title: 'Street',
          type: 'string',
          description: 'House number, street name, barangay.',
        },
        {
          name: 'city',
          title: 'City / Municipality',
          type: 'string',
        },
        {
          name: 'state',
          title: 'Province',
          type: 'string',
        },
        {
          name: 'postalCode',
          title: 'Postal Code',
          type: 'string',
        },
        {
          name: 'country',
          title: 'Country',
          type: 'string',
          initialValue: 'Philippines',
        },
      ],
    },

    // --- Meta ---
    {
      name: 'createdAt',
      title: 'Created At',
      type: 'datetime',
      group: 'meta',
      readOnly: true,
      description: 'Timestamp when the order was placed. Set automatically.',
    },
  ],
  preview: {
    select: {
      title: 'orderNumber',
      subtitle: 'status',
      customer: 'customer.name',
    },
    prepare({ title, subtitle, customer }) {
      return {
        title: `Order #${title}`,
        subtitle: `${customer ?? 'Unknown'} — ${subtitle}`,
      };
    },
  },
  orderings: [
    {
      title: 'Newest First',
      name: 'createdAtDesc',
      by: [{ field: 'createdAt', direction: 'desc' }],
    },
    {
      title: 'Status',
      name: 'statusAsc',
      by: [{ field: 'status', direction: 'asc' }],
    },
  ],
};
