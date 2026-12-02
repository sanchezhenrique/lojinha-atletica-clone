import type { CheckoutItem, Order } from './order.types.js';

export abstract class OrdersRepository {
  abstract create(userId: string, items: CheckoutItem[]): Promise<Order>;
  abstract findMyOrders(userId: string): Promise<Order[]>;
  abstract findAll(): Promise<Order[]>;
}
