
export enum OrderStatus {
  PENDING = 'Pendente',
  PREPARING = 'Preparando',
  SHIPPED = 'Enviado',
  DELIVERED = 'Entregue',
  CANCELLED = 'Cancelado'
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  available: boolean;
}

export interface OrderItem {
  product: Product;
  quantity: number;
  observations?: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  createdAt: Date;
  address: string;
  paymentMethod: 'Pix' | 'Cartão' | 'Dinheiro';
}

export interface Category {
  id: string;
  name: string;
}

export type ViewType = 'dashboard' | 'orders' | 'menu' | 'customers' | 'settings' | 'storefront';
