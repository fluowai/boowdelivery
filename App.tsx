
import React, { useState, useCallback, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import OrderManager from './components/OrderManager';
import MenuManager from './components/MenuManager';
import Storefront from './components/Storefront';
import { ViewType, Product, Order, OrderStatus, Category, OrderItem } from './types';
import { INITIAL_PRODUCTS, INITIAL_CATEGORIES, MOCK_ORDERS } from './constants';
import { Bell, Search, User } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [categories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);

  // Persistence (Simulated)
  useEffect(() => {
    const savedProducts = localStorage.getItem('boow_products');
    if (savedProducts) setProducts(JSON.parse(savedProducts));
    
    const savedOrders = localStorage.getItem('boow_orders');
    if (savedOrders) {
      const parsed = JSON.parse(savedOrders);
      setOrders(parsed.map((o: any) => ({ ...o, createdAt: new Date(o.createdAt) })));
    }
  }, []);

  const saveToStorage = useCallback((key: string, data: any) => {
    localStorage.setItem(key, JSON.stringify(data));
  }, []);

  const handleUpdateStatus = (id: string, status: OrderStatus) => {
    const newOrders = orders.map(o => o.id === id ? { ...o, status } : o);
    setOrders(newOrders);
    saveToStorage('boow_orders', newOrders);
  };

  const handleUpdateProduct = (updated: Product) => {
    const newProducts = products.map(p => p.id === updated.id ? updated : p);
    setProducts(newProducts);
    saveToStorage('boow_products', newProducts);
  };

  const handlePlaceOrder = (items: OrderItem[], details: { name: string, phone: string, address: string, payment: string }) => {
    const newOrder: Order = {
      id: (orders.length + 1001).toString(),
      customerName: details.name,
      customerPhone: details.phone,
      items,
      total: items.reduce((acc, i) => acc + i.product.price * i.quantity, 0),
      status: OrderStatus.PENDING,
      createdAt: new Date(),
      address: details.address,
      paymentMethod: details.payment as any
    };
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    saveToStorage('boow_orders', updatedOrders);
    alert('Pedido recebido com sucesso no sistema!');
  };

  if (currentView === 'storefront') {
    return (
      <Storefront 
        products={products} 
        categories={categories} 
        onPlaceOrder={handlePlaceOrder}
        onBack={() => setCurrentView('dashboard')}
      />
    );
  }

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard />;
      case 'orders': return <OrderManager orders={orders} onUpdateStatus={handleUpdateStatus} />;
      case 'menu': return <MenuManager products={products} categories={categories} onAddProduct={(p) => setProducts([...products, p])} onUpdateProduct={handleUpdateProduct} />;
      case 'customers': return (
        <div className="bg-white p-12 rounded-3xl text-center text-slate-400 border border-dashed border-slate-300">
          <p className="text-xl font-medium">Módulo de Gestão de Clientes em breve!</p>
          <p className="text-sm">Visualize o histórico e fidelidade dos seus clientes aqui.</p>
        </div>
      );
      case 'settings': return (
        <div className="max-w-2xl bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-2xl font-bold text-slate-800">Configurações do Estabelecimento</h2>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-sm font-semibold text-slate-700">Nome da Loja</label>
                <input type="text" defaultValue="Boow Delivery Central" className="w-full p-3 border border-slate-200 rounded-xl outline-none" />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-semibold text-slate-700">WhatsApp Oficial</label>
                <input type="text" defaultValue="(11) 99999-9999" className="w-full p-3 border border-slate-200 rounded-xl outline-none" />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-sm font-semibold text-slate-700">Link da Loja</label>
              <div className="flex gap-2">
                <input type="text" readOnly value="boow.delivery/loja-central" className="flex-1 p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-indigo-600 font-medium" />
                <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-bold">Copiar</button>
              </div>
            </div>
            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button className="bg-indigo-600 text-white px-8 py-3 rounded-2xl font-bold shadow-lg shadow-indigo-200">Salvar Tudo</button>
            </div>
          </div>
        </div>
      );
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar currentView={currentView} setView={setCurrentView} />
      <main className="flex-1 ml-64 p-8 lg:p-12 overflow-y-auto">
        <header className="mb-8 flex justify-between items-center bg-white/50 backdrop-blur-md p-4 rounded-3xl border border-white sticky top-4 z-10 shadow-sm">
          <div className="flex items-center gap-4 bg-white px-4 py-2 rounded-2xl border border-slate-100 shadow-sm">
            <Search size={18} className="text-slate-400" />
            <input type="text" placeholder="Pesquisar..." className="bg-transparent outline-none text-sm w-48 lg:w-64" />
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-500 hover:bg-white rounded-xl transition-all">
              <Bell size={22} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-10 w-px bg-slate-200 mx-2"></div>
            <div className="flex items-center gap-3 pl-2 group cursor-pointer">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-800">Admin Boow</p>
                <p className="text-xs text-slate-500">Gerente Geral</p>
              </div>
              <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <User size={20} />
              </div>
            </div>
          </div>
        </header>

        {/* Updated max-w-7xl to max-w-[1600px] to occupy more space on sides */}
        <div className="max-w-[1600px] mx-auto pb-12">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
