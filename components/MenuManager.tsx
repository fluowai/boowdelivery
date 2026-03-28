
import React from 'react';
import { Product, Category } from '../types';
import { Plus, Edit2, Trash2, ToggleLeft, ToggleRight, Sparkles } from 'lucide-react';
import { generateDescription } from '../services/geminiService';

interface MenuManagerProps {
  products: Product[];
  categories: Category[];
  onAddProduct: (p: Product) => void;
  onUpdateProduct: (p: Product) => void;
}

const MenuManager: React.FC<MenuManagerProps> = ({ products, categories, onAddProduct, onUpdateProduct }) => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [editingProduct, setEditingProduct] = React.useState<Product | null>(null);
  const [loadingAI, setLoadingAI] = React.useState(false);

  const handleAISuggestion = async () => {
    if (!editingProduct?.name) return;
    setLoadingAI(true);
    const desc = await generateDescription(editingProduct.name);
    setEditingProduct(prev => prev ? { ...prev, description: desc } : null);
    setLoadingAI(false);
  };

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Cardápio</h2>
          <p className="text-slate-500">Gerencie seus itens e categorias.</p>
        </div>
        <button 
          onClick={() => {
            setEditingProduct({ id: Math.random().toString(), name: '', description: '', price: 0, category: categories[0].name, image: 'https://picsum.photos/400/300', available: true });
            setIsModalOpen(true);
          }}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-700 transition-shadow shadow-md shadow-indigo-200"
        >
          <Plus size={20} />
          Novo Produto
        </button>
      </header>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Item</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Categoria</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Preço</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {products.map(product => (
              <tr key={product.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={product.image} className="w-12 h-12 rounded-lg object-cover" alt="" />
                    <div>
                      <p className="font-semibold text-slate-800">{product.name}</p>
                      <p className="text-xs text-slate-500 truncate max-w-xs">{product.description}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium">
                    {product.category}
                  </span>
                </td>
                <td className="px-6 py-4 font-semibold text-slate-800">R$ {product.price.toFixed(2)}</td>
                <td className="px-6 py-4">
                  <button className={`${product.available ? 'text-emerald-500' : 'text-slate-300'}`}>
                    {product.available ? <ToggleRight size={32} /> : <ToggleLeft size={32} />}
                  </button>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button 
                      onClick={() => {
                        setEditingProduct(product);
                        setIsModalOpen(true);
                      }}
                      className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-xl overflow-hidden shadow-2xl">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-xl font-bold text-slate-800">Editar Produto</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">Fechar</button>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="text-sm font-semibold text-slate-700">Nome do Produto</label>
                <input 
                  type="text" 
                  value={editingProduct?.name} 
                  onChange={e => setEditingProduct(p => p ? {...p, name: e.target.value} : null)}
                  className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                  placeholder="Ex: Burger Bacon Especial"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-semibold text-slate-700">Descrição</label>
                  <button 
                    onClick={handleAISuggestion}
                    disabled={loadingAI}
                    className="text-xs flex items-center gap-1 text-indigo-600 hover:text-indigo-700 font-bold"
                  >
                    <Sparkles size={12} /> {loadingAI ? 'Gerando...' : 'Gerar com IA Boow'}
                  </button>
                </div>
                <textarea 
                  rows={3}
                  value={editingProduct?.description}
                  onChange={e => setEditingProduct(p => p ? {...p, description: e.target.value} : null)}
                  className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                  placeholder="Conte o que vem no prato..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-slate-700">Preço (R$)</label>
                  <input 
                    type="number" 
                    value={editingProduct?.price}
                    onChange={e => setEditingProduct(p => p ? {...p, price: Number(e.target.value)} : null)}
                    className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-slate-700">Categoria</label>
                  <select 
                    value={editingProduct?.category}
                    onChange={e => setEditingProduct(p => p ? {...p, category: e.target.value} : null)}
                    className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                  >
                    {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
              <button onClick={() => setIsModalOpen(false)} className="px-6 py-2 font-semibold text-slate-600 hover:bg-slate-200 rounded-xl transition-colors">Cancelar</button>
              <button 
                onClick={() => {
                  if (editingProduct) onUpdateProduct(editingProduct);
                  setIsModalOpen(false);
                }}
                className="px-6 py-2 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
              >
                Salvar Alterações
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MenuManager;
