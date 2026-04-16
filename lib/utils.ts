import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCOP(value: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function getCartItemKey(
  productId: string,
  color: string,
  size?: string
): string {
  return `${productId}-${color}${size ? `-${size}` : ''}`;
}

export function generateOrderId(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `PLZ-${timestamp}-${random}`;
}

export const SHIPPING_THRESHOLD = 150000; // COP
export const SHIPPING_COST = 15000; // COP
export const FREE_SHIPPING = 0; // COP

export function calculateShipping(subtotal: number): number {
  return subtotal >= SHIPPING_THRESHOLD ? FREE_SHIPPING : SHIPPING_COST;
}
