import React, { useState, useEffect } from 'react';
import { products } from '../data/mockProducts';
import ProductCard from '../components/ProductCard';
import { ProductSkeleton } from '../components/Skeleton';
import { Search, SlidersHorizontal } from 'lucide-react';

interface ShopPageProps {
  category?: 'clothing' | 'home-decor' | 'jewelry';
}

const ShopPage: React.FC<ShopPageProps> = ({ category }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading state
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, [category]);

  const filteredProducts = products.filter(product => {
    const matchesCategory = category ? product.category === category : true;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-creamy-base min-h-screen py-12 px-4 page-fade-in">
      <div className="max-w-6xl mx-auto">
        <header className="mb-12">
          <nav className="text-xs font-inter text-charcoal-comfort/40 mb-4 flex gap-2 uppercase tracking-widest font-bold">
            <a href="/" className="hover:text-hearth-warmth transition-colors">Home</a>
            <span>/</span>
            <span>{category ? category.replace('-', ' ') : 'Collection'}</span>
          </nav>
          
          <h1 className="font-playfair font-bold text-4xl md:text-6xl capitalize mb-6 text-charcoal-comfort">
            {category ? category.replace('-', ' ') : 'Our Collection'}
          </h1>
          
          <p className="font-inter text-charcoal-comfort/60 max-w-xl mb-12 text-lg leading-relaxed">
            Explore our curated selection of aesthetic finds, hand-picked for your unique vibe. Each piece is chosen to bring a touch of charm to your life.
          </p>

          <div className="flex flex-col md:flex-row gap-6 items-center justify-between border-y border-charcoal-comfort/5 py-8">
            <div className="relative w-full md:w-96">
              <input
                type="text"
                placeholder="Search treasures..."
                className="w-full pl-12 pr-4 py-4 rounded-button border border-charcoal-comfort/10 focus:outline-none focus:border-hearth-warmth bg-white font-inter shadow-sm transition-all focus:shadow-md"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="h-5 w-5 absolute left-4 top-1/2 -translate-y-1/2 text-charcoal-comfort/30" />
            </div>
            
            <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                <button className="flex items-center gap-2 font-nunito font-bold text-charcoal-comfort/60 hover:text-hearth-warmth transition-colors border border-charcoal-comfort/10 px-4 py-2 rounded-button bg-white">
                    <SlidersHorizontal size={18} />
                    <span>Filter</span>
                </button>
                <div className="text-xs font-inter text-charcoal-comfort/40 uppercase tracking-widest font-bold">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
                </div>
            </div>
          </div>
        </header>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
              <ProductSkeleton key={i} />
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-32 text-center bg-white rounded-card border border-charcoal-comfort/5 shadow-sm">
            <div className="w-20 h-20 bg-creamy-base rounded-full flex items-center justify-center mx-auto mb-6 text-charcoal-comfort/20">
                <Search size={40} />
            </div>
            <h3 className="font-playfair font-bold text-3xl mb-4 text-charcoal-comfort">No treasures found</h3>
            <p className="font-inter text-charcoal-comfort/60 max-w-xs mx-auto">Try searching for something else or browse another category to find your perfect match.</p>
            <button 
                onClick={() => setSearchQuery('')}
                className="mt-8 text-hearth-warmth font-nunito font-bold hover:underline"
            >
                Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShopPage;
