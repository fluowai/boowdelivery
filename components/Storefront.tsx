
import React from 'react';
import { Product, OrderItem, Category } from '../types';
import { ShoppingCart, Send, ChevronRight, Minus, Plus, X } from 'lucide-react';

interface StorefrontProps {
  products: Product[];
  categories: Category[];
  onPlaceOrder: (items: OrderItem[], details: { name: string, phone: string, address: string, payment: string }) => void;
  onBack: () => void;
}

const Storefront: React.FC<StorefrontProps> = ({ products, categories, onPlaceOrder, onBack }) => {
  const [cart, setCart] = React.useState<OrderItem[]>([]);
  const [isCartOpen, setIsCartOpen] = React.useState(false);
  const [step, setStep] = React.useState<'menu' | 'checkout'>('menu');
  const [customer, setCustomer] = React.useState({ name: '', phone: '', address: '', payment: 'Pix' });

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.product.id === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const total = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const handleFinish = () => {
    onPlaceOrder(cart, customer);
    // WhatsApp flow
    const message = `*Novo Pedido Boow Delivery*%0A%0A*Cliente:* ${customer.name}%0A*Tel:* ${customer.phone}%0A*Endereço:* ${customer.address}%0A%0A*Itens:*%0A${cart.map(i => `${i.quantity}x ${i.product.name}`).join('%0A')}%0A%0A*Total:* R$ ${total.toFixed(2)}%0A*Pagamento:* ${customer.payment}`;
    window.open(`https://wa.me/5511999999999?text=${message}`, '_blank');
    onBack();
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 px-6 py-4 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">B</div>
          <h1 className="text-lg font-bold text-slate-800">Boow Delivery</h1>
        </div>
        <button onClick={onBack} className="text-sm text-slate-500 hover:text-indigo-600 font-medium">Voltar ao Painel</button>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-3xl p-8 mb-8 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-2">Fome de Boow?</h2>
            <p className="text-indigo-100 max-w-md">Os melhores burgers artesanais da cidade com entrega rápida e quentinha.</p>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        </div>

        {step === 'menu' ? (
          <div className="space-y-12">
            {categories.map(cat => {
              const catProducts = products.filter(p => p.category === cat.name);
              if (catProducts.length === 0) return null;
              return (
                <section key={cat.id}>
                  <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <span className="w-1.5 h-6 bg-indigo-600 rounded-full"></span>
                    {cat.name}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {catProducts.map(product => (
                      <div key={product.id} className="bg-white p-4 rounded-2xl border border-slate-200 flex gap-4 hover:shadow-md transition-shadow group">
                        <img src={product.image} className="w-24 h-24 rounded-xl object-cover" alt="" />
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <h4 className="font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">{product.name}</h4>
                            <p className="text-xs text-slate-500 line-clamp-2 mt-1">{product.description}</p>
                          </div>
                          <div className="flex justify-between items-center mt-2">
                            <span className="font-bold text-indigo-600">R$ {product.price.toFixed(2)}</span>
                            <button 
                              onClick={() => addToCart(product)}
                              className="w-8 h-8 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all"
                            >
                              <Plus size={18} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        ) : (
          <div className="max-w-xl mx-auto space-y-8 animate-in slide-in-from-right-4 duration-300">
             <button onClick={() => setStep('menu')} className="text-indigo-600 font-bold flex items-center gap-2 mb-4">
              <ChevronRight className="rotate-180" size={18} /> Voltar ao Cardápio
            </button>
            
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6">
              <h3 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-4">Dados de Entrega</h3>
              
              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-slate-600">Nome Completo</label>
                  <input 
                    type="text"
                    value={customer.name}
                    onChange={e => setCustomer({...customer, name: e.target.value})}
                    placeholder="Como devemos te chamar?"
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-slate-600">WhatsApp</label>
                  <input 
                    type="tel"
                    value={customer.phone}
                    onChange={e => setCustomer({...customer, phone: e.target.value})}
                    placeholder="(00) 00000-0000"
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-slate-600">Endereço de Entrega</label>
                  <textarea 
                    rows={3}
                    value={customer.address}
                    onChange={e => setCustomer({...customer, address: e.target.value})}
                    placeholder="Rua, número, bairro e ponto de referência..."
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-semibold text-slate-600">Forma de Pagamento</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Pix', 'Cartão', 'Dinheiro'].map(method => (
                    <button 
                      key={method}
                      onClick={() => setCustomer({...customer, payment: method})}
                      className={`p-3 rounded-xl border-2 text-sm font-bold transition-all ${
                        customer.payment === method ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-100 text-slate-400 hover:border-slate-200'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button 
              onClick={handleFinish}
              disabled={!customer.name || !customer.phone || !customer.address}
              className="w-full bg-emerald-500 text-white p-5 rounded-3xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-emerald-200 hover:bg-emerald-600 transition-all disabled:opacity-50 disabled:grayscale"
            >
              <Send size={24} /> Finalizar Pedido no WhatsApp
            </button>
          </div>
        )}
      </main>

      {cart.length > 0 && step === 'menu' && (
        <div className="fixed bottom-0 left-0 w-full p-6 z-40">
          <div className="max-w-xl mx-auto">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="w-full bg-indigo-600 text-white p-5 rounded-3xl font-bold flex items-center justify-between shadow-xl shadow-indigo-200 animate-in slide-in-from-bottom-6"
            >
              <div className="flex items-center gap-3">
                <div className="bg-white/20 px-2 py-1 rounded-lg text-sm">{cart.length}</div>
                <span>Ver Sacola</span>
              </div>
              <span>R$ {total.toFixed(2)}</span>
            </button>
          </div>
        </div>
      )}

      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-md rounded-t-[40px] rounded-b-[20px] shadow-2xl overflow-hidden animate-in slide-in-from-bottom-full duration-300">
            <div className="p-8 pb-4 flex justify-between items-center border-b border-slate-100">
              <h3 className="text-2xl font-bold text-slate-800">Sua Sacola</h3>
              <button onClick={() => setIsCartOpen(false)} className="p-2 bg-slate-100 rounded-full text-slate-400 hover:text-slate-600"><X size={20} /></button>
            </div>
            
            <div className="p-8 max-h-[60vh] overflow-y-auto custom-scrollbar space-y-6">
              {cart.map(item => (
                <div key={item.product.id} className="flex gap-4">
                  <img src={item.product.image} className="w-16 h-16 rounded-xl object-cover" alt="" />
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-slate-800">{item.product.name}</h4>
                      <button onClick={() => removeFromCart(item.product.id)} className="text-rose-500"><X size={16} /></button>
                    </div>
                    <div className="flex justify-between items-center mt-2">
                      <div className="flex items-center gap-3 bg-slate-50 px-3 py-1 rounded-full border border-slate-200">
                        <button onClick={() => updateQuantity(item.product.id, -1)} className="text-indigo-600"><Minus size={14} /></button>
                        <span className="font-bold text-slate-700 min-w-[20px] text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.product.id, 1)} className="text-indigo-600"><Plus size={14} /></button>
                      </div>
                      <span className="font-bold text-slate-800">R$ {(item.product.price * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-8 bg-slate-50 border-t border-slate-100 space-y-4">
              <div className="flex justify-between text-lg">
                <span className="text-slate-500">Subtotal</span>
                <span className="font-bold text-slate-800">R$ {total.toFixed(2)}</span>
              </div>
              <button 
                onClick={() => { setIsCartOpen(false); setStep('checkout'); }}
                className="w-full bg-indigo-600 text-white p-5 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-colors"
              >
                Prosseguir para Entrega <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Storefront;
