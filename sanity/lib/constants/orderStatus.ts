import {
  ClockIcon,
  CheckmarkCircleIcon,
  PackageIcon,
  CloseCircleIcon,
  CreditCardIcon,
} from '@sanity/icons';
import { TruckIcon } from 'lucide-react';
import { type ComponentType } from 'react';

// ─── Status Values ────────────────────────────────────────────────────────────

export const ORDER_STATUSES = [
  'pending',
  'confirmed',
  'processing',
  'paid',
  'shipped',
  'delivered',
  'cancelled',
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

// ─── Config Interface ─────────────────────────────────────────────────────────

export interface OrderStatusConfig {
  value: OrderStatus;
  label: string;
  color: string;
  icon: ComponentType;
  emoji: string;
  iconColor: string;
  iconBg: string;
}

// ─── Status Config Map ────────────────────────────────────────────────────────

export const ORDER_STATUS_CONFIG: Record<OrderStatus, OrderStatusConfig> = {
  pending: {
    value: 'pending',
    label: 'Pending',
    color: '#F59E0B',
    icon: ClockIcon,
    emoji: '⏳',
    iconColor: '#92400E',
    iconBg: '#FEF3C7',
  },
  confirmed: {
    value: 'confirmed',
    label: 'Confirmed',
    color: '#3B82F6',
    icon: CheckmarkCircleIcon,
    emoji: '✅',
    iconColor: '#1E40AF',
    iconBg: '#DBEAFE',
  },
  processing: {
    value: 'processing',
    label: 'Processing',
    color: '#8B5CF6',
    icon: PackageIcon,
    emoji: '⚙️',
    iconColor: '#5B21B6',
    iconBg: '#EDE9FE',
  },
  paid: {
    value: 'paid',
    label: 'Paid',
    color: '#10B981',
    icon: CreditCardIcon,
    emoji: '💳',
    iconColor: '#065F46',
    iconBg: '#D1FAE5',
  },
  shipped: {
    value: 'shipped',
    label: 'Shipped',
    color: '#F97316',
    icon: TruckIcon,
    emoji: '🚚',
    iconColor: '#9A3412',
    iconBg: '#FFEDD5',
  },
  delivered: {
    value: 'delivered',
    label: 'Delivered',
    color: '#22C55E',
    icon: CheckmarkCircleIcon,
    emoji: '📦',
    iconColor: '#14532D',
    iconBg: '#DCFCE7',
  },
  cancelled: {
    value: 'cancelled',
    label: 'Cancelled',
    color: '#EF4444',
    icon: CloseCircleIcon,
    emoji: '❌',
    iconColor: '#7F1D1D',
    iconBg: '#FEE2E2',
  },
};

// ─── Helper Functions ─────────────────────────────────────────────────────────

/** Get the full config object for a given status */
export const getOrderStatusConfig = (status: OrderStatus): OrderStatusConfig =>
  ORDER_STATUS_CONFIG[status];

/** Get just the label for a given status */
export const getOrderStatusLabel = (status: OrderStatus): string =>
  ORDER_STATUS_CONFIG[status].label;

/** Get just the color for a given status */
export const getOrderStatusColor = (status: OrderStatus): string =>
  ORDER_STATUS_CONFIG[status].color;

/** Get just the emoji for a given status */
export const getOrderStatusEmoji = (status: OrderStatus): string =>
  ORDER_STATUS_CONFIG[status].emoji;

/** Get the Sanity-compatible list for use in schema option fields */
export const getOrderStatusList = () =>
  ORDER_STATUSES.map((status) => ({
    title: `${ORDER_STATUS_CONFIG[status].emoji} ${ORDER_STATUS_CONFIG[status].label}`,
    value: status,
  }));

/** Check if an order is in a terminal state (no further transitions expected) */
export const isTerminalStatus = (status: OrderStatus): boolean =>
  ['delivered', 'cancelled'].includes(status);

/** Check if an order is still active / in progress */
export const isActiveStatus = (status: OrderStatus): boolean =>
  !isTerminalStatus(status);
