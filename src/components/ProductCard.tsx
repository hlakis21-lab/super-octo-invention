import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types/product';
import { useCart } from '../hooks/useCart';
import { Plus, ShoppingBag } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-card shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group flex flex-col border border-charcoal-comfort/5">
      <Link 
        to={`/product/${product.id}`} 
        className="relative block aspect-[4/5] overflow-hidden"
        aria-label={`View details for ${product.name}`}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-charcoal-comfort/0 group-hover:bg-charcoal-comfort/10 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
            <div className="bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <ShoppingBag size={20} className="text-hearth-warmth" />
            </div>
        </div>
      </Link>
      
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <span className="text-[10px] font-nunito font-bold uppercase tracking-[0.2em] text-hearth-warmth/60">
            {product.category.replace('-', ' ')}
          </span>
          <button
            onClick={() => addToCart(product)}
            className="p-1 text-charcoal-comfort/40 hover:text-hearth-warmth transition-all transform hover:scale-110"
            aria-label={`Add ${product.name} to bag`}
            title="Add to Bag"
          >
            <Plus size={20} />
          </button>
        </div>
        
        <Link to={`/product/${product.id}`} className="block group/title">
          <h3 className="font-playfair font-bold text-xl text-charcoal-comfort mb-2 group-hover/title:text-hearth-warmth transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>
        
        <div className="mt-auto flex items-center justify-between">
            <p className="font-inter font-bold text-charcoal-comfort/80">
            ${product.price.toFixed(2)}
            </p>
            <div className="flex gap-1">
                {product.tags.slice(0, 1).map(tag => (
                    <span key={tag} className="text-[9px] bg-creamy-base text-charcoal-comfort/40 px-2 py-0.5 rounded-full uppercase font-bold tracking-tighter">
                        {tag}
                    </span>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
