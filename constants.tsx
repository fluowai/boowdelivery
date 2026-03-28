
import { Product, Category, Order, OrderStatus } from './types';

export const INITIAL_CATEGORIES: Category[] = [
  { id: '1', name: 'Hambúrgueres' },
  { id: '2', name: 'Bebidas' },
  { id: '3', name: 'Sobremesas' },
  { id: '4', name: 'Porções' },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Boow Burger Especial',
    description: 'Pão brioche, blend 180g, queijo cheddar, bacon crocante e maionese da casa.',
    price: 34.90,
    category: 'Hambúrgueres',
    image: 'https://picsum.photos/seed/burger1/400/300',
    available: true
  },
  {
    id: 'p2',
    name: 'Cheddar Explosivo',
    description: 'Muito cheddar cremoso, cebola caramelizada e picles.',
    price: 29.90,
    category: 'Hambúrgueres',
    image: 'https://picsum.photos/seed/burger2/400/300',
    available: true
  },
  {
    id: 'p3',
    name: 'Coca-Cola 350ml',
    description: 'Lata gelada.',
    price: 6.00,
    category: 'Bebidas',
    image: 'https://picsum.photos/seed/coke/400/300',
    available: true
  },
  {
    id: 'p4',
    name: 'Batata Rústica',
    description: 'Temperada com páprica e alecrim.',
    price: 18.00,
    category: 'Porções',
    image: 'https://picsum.photos/seed/fries/400/300',
    available: true
  }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: '1001',
    customerName: 'João Silva',
    customerPhone: '11999999999',
    items: [
      { product: INITIAL_PRODUCTS[0], quantity: 2 }
    ],
    total: 69.80,
    status: OrderStatus.PREPARING,
    createdAt: new Date(),
    address: 'Rua das Flores, 123 - Centro',
    paymentMethod: 'Pix'
  },
  {
    id: '1002',
    customerName: 'Maria Oliveira',
    customerPhone: '11888888888',
    items: [
      { product: INITIAL_PRODUCTS[1], quantity: 1 },
      { product: INITIAL_PRODUCTS[2], quantity: 1 }
    ],
    total: 35.90,
    status: OrderStatus.PENDING,
    createdAt: new Date(),
    address: 'Av. Paulista, 1000 - Bela Vista',
    paymentMethod: 'Cartão'
  }
];
