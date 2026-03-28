
import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  Cell
} from 'recharts';
import { 
  TrendingUp, 
  ShoppingBag, 
  Users, 
  DollarSign, 
  Wand2, 
  Clock, 
  Star, 
  Bike, 
  ArrowRight,
  MoreHorizontal
} from 'lucide-react';
import { suggestCampaign } from '../services/geminiService';

const salesData = [
  { name: 'Seg', sales: 4000 },
  { name: 'Ter', sales: 3000 },
  { name: 'Qua', sales: 2000 },
  { name: 'Qui', sales: 2780 },
  { name: 'Sex', sales: 1890 },
  { name: 'Sáb', sales: 2390 },
  { name: 'Dom', sales: 3490 },
];

const hourlyData = [
  { hour: '11h', orders: 12 },
  { hour: '12h', orders: 45 },
  { hour: '13h', orders: 38 },
  { hour: '14h', orders: 15 },
  { hour: '18h', orders: 22 },
  { hour: '19h', orders: 58 },
  { hour: '20h', orders: 74 },
  { hour: '21h', orders: 62 },
  { hour: '22h', orders: 25 },
];

const Dashboard: React.FC = () => {
  const [suggestion, setSuggestion] = React.useState<string | null>(null);
  const [loadingSuggestion, setLoadingSuggestion] = React.useState(false);

  const handleGetSuggestion = async () => {
    setLoadingSuggestion(true);
    const text = await suggestCampaign({ totalSales: 24500, topProduct: 'Boow Burger' });
    setSuggestion(text);
    setLoadingSuggestion(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Painel Executivo</h2>
          <p className="text-slate-500">Análise de performance em tempo real do Boow Delivery.</p>
        </div>
        <div className="flex gap-3">
           <button 
            onClick={handleGetSuggestion}
            disabled={loadingSuggestion}
            className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-2xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 font-semibold"
          >
            <Wand2 size={18} />
            {loadingSuggestion ? 'Analisando...' : 'IA Insights'}
          </button>
        </div>
      </header>

      {suggestion && (
        <div className="bg-gradient-to-r from-indigo-500 to-violet-600 p-0.5 rounded-2xl">
          <div className="bg-white p-5 rounded-[14px] text-slate-700 flex items-start gap-4">
            <div className="mt-1 bg-indigo-100 p-2 rounded-xl text-indigo-600 shadow-sm">
              <Wand2 size={20} />
            </div>
            <div>
              <p className="text-sm font-bold text-indigo-600 mb-1">Dica de Crescimento</p>
              <p className="text-base leading-relaxed">{suggestion}</p>
            </div>
          </div>
        </div>
      )}

      {/* Primary Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Faturamento Mensal', value: 'R$ 24.500', icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-50', trend: '+12.5%' },
          { label: 'Volume de Pedidos', value: '1.420', icon: ShoppingBag, color: 'text-blue-600', bg: 'bg-blue-50', trend: '+5.2%' },
          { label: 'Base de Clientes', value: '852', icon: Users, color: 'text-purple-600', bg: 'bg-purple-50', trend: '+8.1%' },
          { label: 'Ticket Médio', value: 'R$ 64,20', icon: TrendingUp, color: 'text-orange-600', bg: 'bg-orange-50', trend: '-2.4%' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200 hover:shadow-xl hover:border-indigo-100 transition-all group">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-4 rounded-2xl ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform`}>
                <stat.icon size={28} />
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded-lg ${stat.trend.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                {stat.trend}
              </span>
            </div>
            <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
            <h3 className="text-2xl font-bold text-slate-800 mt-1 tracking-tight">{stat.value}</h3>
          </div>
        ))}
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-8">
             <h3 className="font-bold text-slate-800 text-lg">Crescimento de Receita</h3>
             <select className="bg-slate-50 border-none rounded-xl text-sm font-semibold p-2 outline-none">
               <option>Últimos 7 dias</option>
               <option>Último mês</option>
             </select>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 13}} dy={15} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 13}} />
                <Tooltip 
                  cursor={{stroke: '#e2e8f0', strokeWidth: 2}}
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px'}}
                />
                <Area type="monotone" dataKey="sales" stroke="#6366f1" strokeWidth={4} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-bold text-slate-800 text-lg">Top Produtos</h3>
            <button className="text-indigo-600 hover:bg-indigo-50 p-2 rounded-xl transition-colors">
              <MoreHorizontal size={20} />
            </button>
          </div>
          <div className="space-y-6">
            {[
              { name: 'Boow Burger Especial', sales: 450, color: 'bg-indigo-500' },
              { name: 'Cheddar Explosivo', sales: 380, color: 'bg-violet-500' },
              { name: 'Batata Rústica', sales: 310, color: 'bg-blue-500' },
              { name: 'Coca-Cola 350ml', sales: 290, color: 'bg-emerald-500' },
              { name: 'Sobremesa de Nutella', sales: 150, color: 'bg-amber-500' },
            ].map((prod, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-slate-700">{prod.name}</span>
                  <span className="text-xs font-bold text-slate-400">{prod.sales} vendas</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${prod.color} rounded-full transition-all duration-1000 group-hover:brightness-110`} 
                    style={{ width: `${(prod.sales / 450) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Secondary Row: Operational Metrics & Hourly Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
           <h3 className="font-bold text-slate-800 text-lg mb-8">Fluxo de Pedidos por Hora</h3>
           <div className="h-64">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={hourlyData}>
                 <XAxis dataKey="hour" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                 <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                 <Bar dataKey="orders" radius={[6, 6, 0, 0]}>
                   {hourlyData.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={entry.orders > 50 ? '#6366f1' : '#e2e8f0'} />
                   ))}
                 </Bar>
               </BarChart>
             </ResponsiveContainer>
           </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 text-lg mb-8">Saúde Operacional</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Tempo de Entrega', value: '28 min', icon: Clock, color: 'text-blue-600', bg: 'bg-blue-50' },
              { label: 'Avaliação Média', value: '4.9/5.0', icon: Star, color: 'text-amber-600', bg: 'bg-amber-50' },
              { label: 'Entregadores Ativos', value: '12', icon: Bike, color: 'text-emerald-600', bg: 'bg-emerald-50' },
              { label: 'Pedidos Pendentes', value: '04', icon: ShoppingBag, color: 'text-rose-600', bg: 'bg-rose-50' },
            ].map((metric, i) => (
              <div key={i} className="p-5 rounded-2xl border border-slate-50 bg-slate-50/30 flex items-center gap-4">
                <div className={`p-3 rounded-xl ${metric.bg} ${metric.color}`}>
                  <metric.icon size={20} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400">{metric.label}</p>
                  <p className="text-lg font-bold text-slate-800">{metric.value}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-3 text-sm font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-xl transition-all flex items-center justify-center gap-2">
            Ver logs de sistema <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* New Row: Recent Activity Feed (Occupies bottom horizontal space) */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden mb-12">
        <div className="p-8 border-b border-slate-100 flex justify-between items-center">
          <div>
            <h3 className="font-bold text-slate-800 text-lg">Pedidos em Tempo Real</h3>
            <p className="text-sm text-slate-500">Acompanhe as últimas movimentações da cozinha.</p>
          </div>
          <button className="text-indigo-600 text-sm font-bold hover:underline">Ver todos</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-400 text-xs font-bold uppercase tracking-wider">
              <tr>
                <th className="px-8 py-4">ID Pedido</th>
                <th className="px-8 py-4">Cliente</th>
                <th className="px-8 py-4">Itens</th>
                <th className="px-8 py-4">Valor</th>
                <th className="px-8 py-4">Status</th>
                <th className="px-8 py-4 text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { id: '#1052', name: 'Ricardo Dias', items: '2x Combo Bacon', value: 'R$ 84,00', status: 'Em Preparo', statusColor: 'text-blue-600 bg-blue-50' },
                { id: '#1051', name: 'Ana Paula', items: '1x Veggie Burger', value: 'R$ 32,00', status: 'Saiu para Entrega', statusColor: 'text-indigo-600 bg-indigo-50' },
                { id: '#1050', name: 'Carlos Weber', items: '3x Smash Burger', value: 'R$ 112,50', status: 'Entregue', statusColor: 'text-emerald-600 bg-emerald-50' },
                { id: '#1049', name: 'Juliana Lima', items: '1x Boow Burger', value: 'R$ 38,00', status: 'Aguardando', statusColor: 'text-amber-600 bg-amber-50' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-8 py-5 font-bold text-slate-800">{row.id}</td>
                  <td className="px-8 py-5 text-slate-600 font-medium">{row.name}</td>
                  <td className="px-8 py-5 text-slate-500 text-sm">{row.items}</td>
                  <td className="px-8 py-5 font-bold text-slate-800">{row.value}</td>
                  <td className="px-8 py-5">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tight ${row.statusColor}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <button className="text-slate-400 hover:text-indigo-600 transition-colors">
                       <ArrowRight size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
