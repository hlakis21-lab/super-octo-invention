import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sprout, Ribbon, Sparkles, ShoppingBag, ArrowRight, Star } from 'lucide-react';
import { bundles, products } from '../data/mockProducts';
import { useCart } from '../hooks/useCart';
import { Skeleton } from '../components/Skeleton';

const LookbookPage = () => {
  const { addToCart } = useCart();
  const [activeTab, setActiveTab] = useState('cottagecore');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const tabs = [
    { id: 'cottagecore', label: 'Cottagecore', icon: <Sprout size={18} /> },
    { id: 'coquette', label: 'Coquette', icon: <Ribbon size={18} /> },
    { id: 'y2k', label: 'Y2K', icon: <Sparkles size={18} /> },
  ];

  const getActiveBundle = () => {
    switch (activeTab) {
      case 'cottagecore': return bundles.find(b => b.id === 'bundle-cottagecore');
      case 'coquette': return bundles.find(b => b.id === 'bundle-coquette');
      case 'y2k': return bundles.find(b => b.id === 'bundle-y2k');
      default: return bundles[0];
    }
  };

  const activeBundle = getActiveBundle();

  const getLifestyleImage = () => {
    return `/assets/lookbook/lookbook-${activeTab}-lifestyle.png`;
  };

  return (
    <div className="bg-creamy-base page-fade-in min-h-screen">
      {/* Hero Section */}
      <section className="bg-creamy-base py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="font-playfair font-bold text-5xl md:text-7xl text-hearth-warmth mb-6">
            The Lookbook
          </h1>
          <p className="font-nunito font-bold text-charcoal-comfort text-xl mb-12">
            Curated aesthetics for every mood
          </p>
          <div className="w-full aspect-[21/9] rounded-card overflow-hidden shadow-2xl border border-white/20">
            <img 
              src="/assets/lookbook/social-instagram-bundle-launch.png" 
              alt="Charm & Hearth Collection" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Aesthetic Filter Tabs */}
      <section className="sticky top-20 z-40 bg-creamy-base/80 backdrop-blur-md py-6 border-y border-charcoal-comfort/5">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-center gap-4 overflow-x-auto pb-2 sm:pb-0 no-scrollbar">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-8 py-3 rounded-full font-nunito font-bold transition-all whitespace-nowrap shadow-sm ${
                  activeTab === tab.id 
                    ? 'bg-hearth-warmth text-white scale-105 shadow-md' 
                    : 'bg-white text-charcoal-comfort border border-charcoal-comfort/5 hover:bg-creamy-base'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Bundle Feature Section */}
      <section className="py-24 px-4 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <Skeleton className="aspect-square w-full rounded-card" />
              <div className="space-y-6">
                <Skeleton className="h-12 w-3/4" />
                <Skeleton className="h-32 w-full" />
                <Skeleton className="h-10 w-1/4" />
                <div className="flex gap-4">
                  <Skeleton className="h-14 w-40" />
                  <Skeleton className="h-14 w-40" />
                </div>
              </div>
            </div>
          ) : activeBundle ? (
            <div className="flex flex-col gap-24">
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${activeTab === 'coquette' ? 'lg:flex-row-reverse' : ''}`}>
                <div className={`relative ${activeTab === 'coquette' ? 'lg:order-2' : ''}`}>
                  <div className="absolute -inset-4 bg-hearth-warmth/5 rounded-card -rotate-2 z-0"></div>
                  <img 
                    src={getLifestyleImage()} 
                    alt={activeBundle.name}
                    className="relative z-10 w-full rounded-card shadow-2xl border border-white/20"
                  />
                  <div className="absolute -bottom-6 -right-6 z-20 bg-white p-4 rounded-card shadow-xl border border-charcoal-comfort/5 hidden md:block">
                    <p className="font-playfair font-bold text-lg text-hearth-warmth">100% Curated</p>
                    <p className="font-inter text-[10px] text-charcoal-comfort/50 uppercase">Vibe Guaranteed</p>
                  </div>
                </div>

                <div className="flex flex-col gap-8">
                  <div>
                    <h2 className="font-playfair font-bold text-4xl md:text-6xl text-charcoal-comfort mb-6">
                      {activeBundle.name}
                    </h2>
                    <p className="font-inter text-charcoal-comfort/70 text-lg leading-relaxed mb-8">
                      {activeBundle.description}
                    </p>
                    <div className="flex items-center gap-4 mb-10">
                      <div className="flex flex-col">
                        <span className="text-sm text-charcoal-comfort/40 line-through font-inter">
                          ${(activeBundle.price * 1.3).toFixed(2)}
                        </span>
                        <span className="font-playfair font-bold text-5xl text-hearth-warmth">
                          ${activeBundle.price.toFixed(2)}
                        </span>
                      </div>
                      <div className="bg-sage-whisper/20 text-hearth-warmth px-4 py-2 rounded-lg font-nunito font-bold text-sm">
                        Save 15%
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <button
                      onClick={() => addToCart({
                        id: activeBundle.id,
                        name: activeBundle.name,
                        price: activeBundle.price,
                        description: activeBundle.description,
                        image: products.find(p => p.id === activeBundle.items[0])?.image || '',
                        category: activeBundle.category as any,
                        tags: ['bundle']
                      })}
                      className="bg-charcoal-comfort text-white font-nunito font-bold px-10 py-5 rounded-button hover:bg-hearth-warmth transition-all shadow-xl flex items-center justify-center gap-3"
                    >
                      <ShoppingBag size={20} />
                      Add Bundle to Bag
                    </button>
                    <Link 
                      to={`/product/${activeBundle.id}`}
                      className="bg-white text-charcoal-comfort border border-charcoal-comfort/10 font-nunito font-bold px-10 py-5 rounded-button hover:bg-creamy-base transition-all flex items-center justify-center"
                    >
                      View Bundle Details
                    </Link>
                  </div>
                </div>
              </div>

              {/* Included Items Grid */}
              <div>
                <h3 className="font-playfair font-bold text-3xl text-charcoal-comfort mb-12 text-center underline decoration-hearth-warmth/30 underline-offset-8">
                  Everything Included
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                  {activeBundle.items.map(itemId => {
                    const item = products.find(p => p.id === itemId);
                    if (!item) return null;
                    return (
                      <Link 
                        key={item.id} 
                        to={`/product/${item.id}`}
                        className="group bg-white p-6 rounded-card border border-charcoal-comfort/5 hover:shadow-xl transition-all"
                      >
                        <div className="aspect-square rounded-lg overflow-hidden mb-6">
                          <img 
                            src={item.image} 
                            alt={item.name} 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                        </div>
                        <h4 className="font-playfair font-bold text-xl text-charcoal-comfort mb-2 group-hover:text-hearth-warmth">
                          {item.name}
                        </h4>
                        <p className="font-inter text-hearth-warmth font-bold">${item.price.toFixed(2)}</p>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* Mix & Match Section */}
      <section className="bg-white py-24 px-4">
        <div className="max-w-4xl mx-auto bg-creamy-base/50 rounded-card p-12 text-center border border-charcoal-comfort/5 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 text-hearth-warmth/10 pointer-events-none">
            <Sparkles size={120} />
          </div>
          <h2 className="font-playfair font-bold text-4xl mb-6 text-charcoal-comfort">Mix & Match Your Look</h2>
          <p className="font-inter text-charcoal-comfort/70 text-lg mb-10 max-w-2xl mx-auto">
            Feeling creative? Choose any 3 items from our entire collection and save 10% instantly at checkout with code <span className="font-bold text-hearth-warmth">MIX10</span>.
          </p>
          <Link 
            to="/shop" 
            className="bg-charcoal-comfort text-white font-nunito font-bold px-12 py-5 rounded-button hover:bg-hearth-warmth transition-all shadow-xl inline-flex items-center gap-2 group"
          >
            Start Mixing
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-24 px-4 text-center">
        <h2 className="font-playfair font-bold text-4xl md:text-5xl text-charcoal-comfort mb-8">Ready to find your aesthetic?</h2>
        <Link 
          to="/shop" 
          className="bg-hearth-warmth text-white font-nunito font-bold px-12 py-5 rounded-button hover:bg-hearth-warmth/90 transition-all hover:scale-105 shadow-2xl inline-flex items-center gap-2"
        >
          Explore Full Collection
          <ShoppingBag size={20} />
        </Link>
        <p className="mt-8 font-inter text-charcoal-comfort/40 uppercase tracking-widest text-xs font-bold">
          Free Global Shipping on orders over $50
        </p>
      </section>
    </div>
  );
};

export default LookbookPage;
