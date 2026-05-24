import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Order, Product, Category } from '../types';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Package, 
  Settings, 
  Plus, 
  TrendingUp, 
  Clock, 
  CheckCircle2,
  Trash2,
  Edit,
  ArrowLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'orders' | 'products'>('orders');
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  // Stats
  const totalRevenue = orders.reduce((sum, o) => sum + Number(o.total_price), 0);
  const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'preparing').length;

  useEffect(() => {
    fetchAdminData();
    
    // Real-time subscription for orders
    const channel = supabase
      .channel('admin-orders')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, () => {
        fetchAdminData();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchAdminData = async () => {
    const [ordersRes, productsRes, categoriesRes] = await Promise.all([
      supabase.from('orders').select('*, order_items(*, products(*))').order('created_at', { ascending: false }),
      supabase.from('products').select('*').order('name'),
      supabase.from('categories').select('*').order('name')
    ]);

    if (ordersRes.data) setOrders(ordersRes.data);
    if (productsRes.data) setProducts(productsRes.data);
    if (categoriesRes.data) setCategories(categoriesRes.data);
    setLoading(false);
  };

  const updateOrderStatus = async (orderId: string, newStatus: Order['status']) => {
    const { error } = await supabase
      .from('orders')
      .update({ status: newStatus })
      .eq('id', orderId);
    
    if (error) alert('Erreur lors de la mise à jour');
  };

  const deleteProduct = async (id: string) => {
    if (!confirm('Supprimer ce produit ?')) return;
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) alert('Erreur lors de la suppression');
    else fetchAdminData();
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 hidden lg:flex flex-col">
        <div className="p-6 border-b">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
              <LayoutDashboard size={18} />
            </div>
            <span className="font-bold text-lg">Admin Panel</span>
          </Link>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <button 
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'orders' ? 'bg-primary/10 text-primary' : 'text-gray-500 hover:bg-gray-50'}`}
          >
            <ShoppingBag size={20} />
            Commandes
          </button>
          <button 
            onClick={() => setActiveTab('products')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'products' ? 'bg-primary/10 text-primary' : 'text-gray-500 hover:bg-gray-50'}`}
          >
            <Package size={20} />
            Produits
          </button>
          <Link 
            to="/"
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-gray-500 hover:bg-gray-50 transition-colors"
          >
            <ArrowLeft size={20} />
            Retour au site
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white border-b border-gray-200 p-6 sticky top-0 z-10">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900 capitalize">
              {activeTab === 'orders' ? 'Gestion des Commandes' : 'Gestion des Produits'}
            </h1>
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                Live Sync Active
              </span>
            </div>
          </div>
        </header>

        <div className="p-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center">
                  <TrendingUp size={24} />
                </div>
              </div>
              <p className="text-gray-500 text-sm font-medium">Revenu Total</p>
              <h3 className="text-2xl font-black text-gray-900">{totalRevenue.toFixed(2)} €</h3>
            </div>
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-orange-50 text-orange-500 rounded-2xl flex items-center justify-center">
                  <Clock size={24} />
                </div>
              </div>
              <p className="text-gray-500 text-sm font-medium">Commandes En cours</p>
              <h3 className="text-2xl font-black text-gray-900">{pendingOrders}</h3>
            </div>
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-green-50 text-green-500 rounded-2xl flex items-center justify-center">
                  <CheckCircle2 size={24} />
                </div>
              </div>
              <p className="text-gray-500 text-sm font-medium">Commandes Totales</p>
              <h3 className="text-2xl font-black text-gray-900">{orders.length}</h3>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'orders' ? (
              <motion.div
                key="orders"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                {orders.map((order) => (
                  <div key={order.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                    <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h4 className="font-bold text-lg">{order.customer_name}</h4>
                          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                            order.status === 'pending' ? 'bg-orange-100 text-orange-600' :
                            order.status === 'preparing' ? 'bg-blue-100 text-blue-600' :
                            order.status === 'ready' ? 'bg-green-100 text-green-600' :
                            'bg-gray-100 text-gray-600'
                          }`}>
                            {order.status}
                          </span>
                        </div>
                        <p className="text-gray-400 text-sm">#{order.id.slice(0, 8)} • {new Date(order.created_at).toLocaleTimeString()}</p>
                      </div>
                      <div className="flex gap-2">
                        {order.status === 'pending' && (
                          <button 
                            onClick={() => updateOrderStatus(order.id, 'preparing')}
                            className="px-4 py-2 bg-blue-500 text-white rounded-xl text-sm font-bold hover:bg-blue-600 transition-colors"
                          >
                            Préparer
                          </button>
                        )}
                        {order.status === 'preparing' && (
                          <button 
                            onClick={() => updateOrderStatus(order.id, 'ready')}
                            className="px-4 py-2 bg-green-500 text-white rounded-xl text-sm font-bold hover:bg-green-600 transition-colors"
                          >
                            Prêt
                          </button>
                        )}
                        {order.status === 'ready' && (
                          <button 
                            onClick={() => updateOrderStatus(order.id, 'delivered')}
                            className="px-4 py-2 bg-gray-900 text-white rounded-xl text-sm font-bold hover:bg-black transition-colors"
                          >
                            Livré
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="border-t border-gray-50 pt-4 flex justify-between items-end">
                      <div className="text-sm text-gray-600 italic">
                        {order.order_items?.map(item => `${item.quantity}x ${item.product?.name || 'Inconnu'}`).join(', ')}
                      </div>
                      <div className="font-bold text-lg text-primary">{Number(order.total_price).toFixed(2)} €</div>
                    </div>
                  </div>
                ))}
                {orders.length === 0 && <p className="text-center py-20 text-gray-400">Aucune commande pour le moment.</p>}
              </motion.div>
            ) : (
              <motion.div
                key="products"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                  <table className="w-full text-left">
                    <thead className="bg-gray-50 text-gray-500 text-sm uppercase font-bold">
                      <tr>
                        <th className="px-6 py-4">Produit</th>
                        <th className="px-6 py-4">Catégorie</th>
                        <th className="px-6 py-4">Prix</th>
                        <th className="px-6 py-4">Statut</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {products.map((product) => (
                        <tr key={product.id} className="hover:bg-gray-50/50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <img src={product.image_url} alt="" className="w-10 h-10 rounded-lg object-cover" />
                              <span className="font-bold">{product.name}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-gray-500">
                            {categories.find(c => c.id === product.category_id)?.name || 'N/A'}
                          </td>
                          <td className="px-6 py-4 font-bold text-primary">{product.price.toFixed(2)} €</td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-1 rounded-md text-[10px] font-black uppercase ${product.is_available ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                              {product.is_available ? 'Disponible' : 'Épuisé'}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex justify-end gap-2">
                              <button className="p-2 text-gray-400 hover:text-blue-500 transition-colors">
                                <Edit size={18} />
                              </button>
                              <button 
                                onClick={() => deleteProduct(product.id)}
                                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                              >
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="p-6 border-t bg-gray-50 flex justify-center">
                    <button className="flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-2xl font-bold hover:bg-black transition-all">
                      <Plus size={20} />
                      Ajouter un produit
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
