export interface Order { id: string; items: OrderItem[]; total: number; subtotal: number; tax: number; shipping: number; status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled'; createdAt: string; shippingAddress: Address; billingAddress: Address; paymentMethod: string; }
export interface OrderItem { productId: string; name: string; quantity: number; unitPrice: number; totalPrice: number; }
export interface Address { street: string; city: string; state: string; zip: string; country: string; }
export function calculateOrderTotal(items: OrderItem[], taxRate: number, shippingCost: number): Omit<Order, 'id' | 'createdAt' | 'status' | 'shippingAddress' | 'billingAddress' | 'paymentMethod'> {
  const subtotal = items.reduce((s, i) => s + i.totalPrice, 0);
  const tax = Math.round(subtotal * taxRate * 100) / 100;
  return { items, subtotal, tax, shipping: shippingCost, total: subtotal + tax + shippingCost };
}
