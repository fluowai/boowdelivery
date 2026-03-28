
import React from 'react';
import { Order, OrderStatus } from '../types';
import { Search, Filter, Phone, MapPin, Clock, CheckCircle2, XCircle, MoreVertical, ShoppingBag, Calendar, Share2 } from 'lucide-react';

interface OrderManagerProps {
  orders: Order[];
  onUpdateStatus: (id: string, status: OrderStatus) => void;
}

type DateFilterType = 'hoje' | 'semana' | 'mes' | 'todos';

const OrderManager: React.FC<OrderManagerProps> = ({ orders, onUpdateStatus }) => {
  const [filter, setFilter] = React.useState<string>('todos');
  const [dateFilter, setDateFilter] = React.useState<DateFilterType>('todos');

  const filteredOrders = orders.filter(order => {
    // Filtro de Status
    const matchesStatus = filter === 'todos' || order.status === filter;
    
    // Filtro de Data
    const now = new Date();
    const orderDate = new Date(order.createdAt);
    let matchesDate = true;

    if (dateFilter === 'hoje') {
      matchesDate = orderDate.toDateString() === now.toDateString();
    } else if (dateFilter === 'semana') {
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(now.getDate() - 7);
      matchesDate = orderDate >= sevenDaysAgo;
    } else if (dateFilter === 'mes') {
      matchesDate = orderDate.getMonth() === now.getMonth() && orderDate.getFullYear() === now.getFullYear();
    }

    return matchesStatus && matchesDate;
  });

  const getStatusColor = (status: OrderStatus) => {
    switch(status) {
      case OrderStatus.PENDING: return 'bg-amber-100 text-amber-700 border-amber-200';
      case OrderStatus.PREPARING: return 'bg-blue-100 text-blue-700 border-blue-200';
      case OrderStatus.SHIPPED: return 'bg-indigo-100 text-indigo-700 border-indigo-200';
      case OrderStatus.DELIVERED: return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case OrderStatus.CANCELLED: return 'bg-rose-100 text-rose-700 border-rose-200';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const handleShare = (order: Order) => {
    const message = `Olá! O pedido #${order.id} de ${order.customerName} foi recebido. Total: R$ ${order.total.toFixed(2)}. Acompanhe seu status no Boow Delivery!`;
    navigator.clipboard.writeText(message).then(() => {
      // Usando uma abordagem simples de feedback sem alert se possível, 
      // mas como o sistema já usa alert em App.tsx, manteremos a consistência ou apenas faremos a ação.
      // Vou apenas copiar, o usuário pediu para adicionar o botão que copia.
    }).catch(err => {
      console.error('Erro ao copiar: ', err);
    });
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Gestão de Pedidos</h2>
          <p className="text-slate-500">Controle o fluxo da sua cozinha e histórico de vendas.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar por cliente ou ID..."
              className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full md:w-64 shadow-sm"
            />
          </div>
          <button className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors shadow-sm">
            <Filter size={18} />
          </button>
        </div>
      </header>

      {/* Seção de Filtros */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="space-y-3">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></div>
            Status do Pedido
          </label>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {['todos', ...Object.values(OrderStatus)].map(s => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
                  filter === s 
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100' 
                    : 'bg-slate-50 text-slate-500 border border-slate-100 hover:bg-slate-100'
                }`}
              >
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3 border-t lg:border-t-0 lg:border-l border-slate-100 lg:pl-6 pt-3 lg:pt-0">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <Calendar size={14} />
            Período de Tempo
          </label>
          <div className="flex gap-2">
            {(['hoje', 'semana', 'mes', 'todos'] as DateFilterType[]).map(df => (
              <button
                key={df}
                onClick={() => setDateFilter(df)}
                className={`flex-1 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  dateFilter === df 
                    ? 'bg-indigo-100 text-indigo-700 border border-indigo-200' 
                    : 'bg-slate-50 text-slate-500 border border-slate-100 hover:bg-slate-100'
                }`}
              >
                {df === 'hoje' ? 'Hoje' : df === 'semana' ? 'Semana' : df === 'mes' ? 'Mês' : 'Tudo'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredOrders.map(order => (
          <div key={order.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all overflow-hidden flex flex-col group">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-800"># {order.id}</span>
                <button 
                  onClick={() => handleShare(order)}
                  className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-white rounded-lg transition-all"
                  title="Compartilhar Pedido"
                >
                  <Share2 size={14} />
                </button>
              </div>
              <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider border ${getStatusColor(order.status)}`}>
                {order.status}
              </span>
            </div>
            
            <div className="p-5 flex-1 space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 font-bold shadow-sm">
                  {order.customerName.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 leading-none mb-1">{order.customerName}</h4>
                  <p className="text-xs text-slate-500 flex items-center gap-1 font-medium">
                    <Phone size={12} /> {order.customerPhone}
                  </p>
                </div>
              </div>

              <div className="space-y-2 border-y border-slate-50 py-4">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-sm">
                    <span className="text-slate-600 font-medium">{item.quantity}x {item.product.name}</span>
                    <span className="font-bold text-slate-800">R$ {(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
                <div className="pt-2 flex justify-between font-black text-indigo-600 text-base">
                  <span>Total</span>
                  <span>R$ {order.total.toFixed(2)}</span>
                </div>
              </div>

              <div className="space-y-2.5 text-xs text-slate-500 font-medium">
                <p className="flex items-start gap-2 leading-tight">
                  <MapPin size={14} className="mt-0.5 text-slate-400 shrink-0" /> 
                  {order.address}
                </p>
                <p className="flex items-center gap-2">
                  <Clock size={14} className="text-slate-400 shrink-0" /> 
                  {order.createdAt.toLocaleDateString()} às {order.createdAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>

            <div className="p-4 bg-slate-50 grid grid-cols-2 gap-3">
              <button 
                onClick={() => onUpdateStatus(order.id, OrderStatus.CANCELLED)}
                className="flex items-center justify-center gap-2 py-2.5 text-rose-600 hover:bg-rose-100 rounded-xl transition-colors text-xs font-bold"
              >
                <XCircle size={16} /> Cancelar
              </button>
              <button 
                onClick={() => onUpdateStatus(order.id, OrderStatus.PREPARING)}
                className="flex items-center justify-center gap-2 py-2.5 bg-indigo-600 text-white hover:bg-indigo-700 rounded-xl transition-all text-xs font-bold shadow-lg shadow-indigo-100"
              >
                <CheckCircle2 size={16} /> Aceitar
              </button>
            </div>
          </div>
        ))}

        {filteredOrders.length === 0 && (
          <div className="col-span-full py-20 text-center bg-white rounded-3xl border border-dashed border-slate-300">
            <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag size={40} className="text-slate-200" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">Nenhum pedido encontrado</h3>
            <p className="text-slate-500 max-w-xs mx-auto">Tente alterar os filtros de status ou o período de tempo para encontrar o que procura.</p>
            <button 
              onClick={() => { setFilter('todos'); setDateFilter('todos'); }}
              className="mt-6 px-6 py-2 bg-indigo-50 text-indigo-600 font-bold rounded-xl hover:bg-indigo-100 transition-colors"
            >
              Limpar Filtros
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderManager;
