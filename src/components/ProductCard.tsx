import React from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Product } from '../types';
import { useCartStore } from '../store/useCartStore';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="group bg-white rounded-3xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
    >
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-gray-50 mb-4">
        <img
          src={product.image_url || 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=500'}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {!product.is_available && (
          <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] flex items-center justify-center">
            <span className="bg-gray-900 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              Épuisé
            </span>
          </div>
        )}
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-start">
          <h3 className="font-bold text-gray-900 text-lg leading-tight">{product.name}</h3>
          <span className="font-bold text-primary">{product.price.toFixed(2)} €</span>
        </div>
        <p className="text-gray-500 text-sm line-clamp-2">{product.description}</p>
        
        <div className="pt-2">
          <button
            onClick={() => addItem(product)}
            disabled={!product.is_available}
            className="w-full py-3 bg-gray-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-primary transition-colors disabled:opacity-50 disabled:hover:bg-gray-900 active:scale-95 duration-200"
          >
            <Plus size={20} />
            Ajouter au panier
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
