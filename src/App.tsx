import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ShoppingBag, Star, Heart, Sparkles, Box, ShieldCheck, ArrowRight } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProductCard from './components/ProductCard';
import ShopPage from './pages/ShopPage';
import CartPage from './pages/CartPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CheckoutPage from './pages/CheckoutPage';
import LookbookPage from './pages/LookbookPage';
import NotFoundPage from './pages/NotFoundPage';
import ErrorBoundary from './components/ErrorBoundary';
import { products, bundles } from './data/mockProducts';
import { CartProvider, useCart } from './hooks/useCart';
import { Skeleton, ProductSkeleton } from './components/Skeleton';

function Home() {
  const { addToCart } = useCart();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-creamy-base page-fade-in">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/assets/hero-banner-main.png" 
            alt="Aesthetic Home Decor and Fashion" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal-comfort/20 backdrop-blur-[2px]"></div>
        </div>
        
        <div className="relative z-10 max-w-6xl mx-auto px-4 w-full">
          <div className="max-w-2xl bg-creamy-base/80 backdrop-blur-md p-8 md:p-12 rounded-card shadow-2xl border border-white/20 transform -rotate-1">
            <div className="flex items-center gap-2 text-hearth-warmth font-nunito font-bold text-sm uppercase tracking-widest mb-4">
              <Sparkles size={16} />
              <span>Curated with Love</span>
            </div>
            <h1 className="font-playfair font-bold text-5xl md:text-7xl text-charcoal-comfort mb-6 leading-tight">
              Curated charm for you & your home
            </h1>
            <p className="font-inter text-charcoal-comfort/80 text-lg mb-8 leading-relaxed">
              Discover a hand-picked collection of on-trend fashion, jewelry, and home decor designed to elevate your everyday aesthetic.
            </p>
            <div className="flex gap-4">
              <Link 
                to="/shop" 
                className="bg-hearth-warmth text-white font-nunito font-bold px-8 py-4 rounded-button hover:bg-hearth-warmth/90 transition-all hover:scale-105 shadow-lg flex items-center gap-2"
              >
                Shop the Collection
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Aesthetic Starter Kits (Bundles) */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-playfair font-bold text-4xl md:text-5xl text-charcoal-comfort mb-4">Aesthetic Starter Kits</h2>
            <p className="font-inter text-charcoal-comfort/60 max-w-2xl mx-auto text-lg">
              Our curated bundles give you the complete look for less. Perfect as gifts or a treat for yourself.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {isLoading ? (
                [1, 2, 3].map(i => (
                    <div key={i} className="flex flex-col gap-4">
                        <Skeleton className="h-64 w-full rounded-card" />
                        <Skeleton className="h-8 w-3/4 mx-auto" />
                        <Skeleton className="h-20 w-full" />
                    </div>
                ))
            ) : (
                bundles.map(bundle => (
                <div key={bundle.id} className="group bg-creamy-base rounded-card overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-charcoal-comfort/5 flex flex-col">
                    <div className="h-64 overflow-hidden relative">
                    <img 
                        src={products.find(p => p.id === bundle.items[0])?.image || ''} 
                        alt={bundle.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4">
                        <span className="bg-white/90 backdrop-blur-sm text-hearth-warmth text-[10px] font-nunito font-bold px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1 uppercase tracking-widest">
                        <Star size={12} fill="currentColor" />
                        BUNDLE SAVINGS
                        </span>
                    </div>
                    </div>
                    <div className="p-8 flex flex-col flex-grow text-center">
                    <h4 className="font-playfair font-bold text-2xl text-charcoal-comfort mb-3 group-hover:text-hearth-warmth transition-colors">
                        {bundle.name}
                    </h4>
                    <p className="font-inter text-charcoal-comfort/70 text-sm mb-6 leading-relaxed">
                        {bundle.description}
                    </p>
                    <div className="mt-auto pt-6 border-t border-charcoal-comfort/5 flex flex-col gap-4">
                        <div className="flex flex-col items-center">
                            <span className="text-xs text-charcoal-comfort/40 line-through font-inter mb-1">
                                ${(bundle.price * 1.3).toFixed(2)}
                            </span>
                            <span className="font-playfair font-bold text-3xl text-hearth-warmth">
                                ${bundle.price.toFixed(2)}
                            </span>
                        </div>
                        <button
                        onClick={() => addToCart({
                            id: bundle.id,
                            name: bundle.name,
                            price: bundle.price,
                            description: bundle.description,
                            image: products.find(p => p.id === bundle.items[0])?.image || '',
                            category: bundle.category as any,
                            tags: ['bundle']
                        })}
                        className="w-full bg-charcoal-comfort text-white font-nunito font-bold py-4 rounded-button hover:bg-hearth-warmth transition-all shadow-md flex items-center justify-center gap-2"
                        >
                        <ShoppingBag size={18} />
                        Add Kit to Bag
                        </button>
                    </div>
                    </div>
                </div>
                ))
            )}
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-creamy-base py-12 border-y border-charcoal-comfort/5">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex items-center gap-3 justify-center">
              <Box className="text-hearth-warmth" size={24} />
              <div className="text-left">
                <p className="font-nunito font-bold text-sm">Free Global Shipping</p>
                <p className="font-inter text-[10px] text-charcoal-comfort/50 uppercase tracking-tighter">Orders over $50</p>
              </div>
            </div>
            <div className="flex items-center gap-3 justify-center">
              <ShieldCheck className="text-hearth-warmth" size={24} />
              <div className="text-left">
                <p className="font-nunito font-bold text-sm">Secure Checkout</p>
                <p className="font-inter text-[10px] text-charcoal-comfort/50 uppercase tracking-tighter">Stripe Protected</p>
              </div>
            </div>
            <div className="flex items-center gap-3 justify-center">
              <Sparkles className="text-hearth-warmth" size={24} />
              <div className="text-left">
                <p className="font-nunito font-bold text-sm">Vetted Suppliers</p>
                <p className="font-inter text-[10px] text-charcoal-comfort/50 uppercase tracking-tighter">Quality Guaranteed</p>
              </div>
            </div>
            <div className="flex items-center gap-3 justify-center">
              <Heart className="text-hearth-warmth" size={24} />
              <div className="text-left">
                <p className="font-nunito font-bold text-sm">14-Day Returns</p>
                <p className="font-inter text-[10px] text-charcoal-comfort/50 uppercase tracking-tighter">Hassle-Free</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-6xl mx-auto px-4 py-24">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 gap-4">
          <div className="text-center md:text-left">
            <h2 className="font-playfair font-bold text-4xl md:text-5xl text-charcoal-comfort mb-4">Trending Treasures</h2>
            <p className="font-inter text-charcoal-comfort/60 text-lg">Curated pieces our community is loving right now.</p>
          </div>
          <Link 
            to="/shop" 
            className="font-nunito font-bold text-hearth-warmth hover:text-hearth-warmth/80 transition-colors flex items-center gap-2 group"
          >
            Explore Full Shop
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {isLoading ? (
            [1, 2, 3, 4].map(i => <ProductSkeleton key={i} />)
          ) : (
            products.slice(0, 8).map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-sage-whisper/10 py-24 px-4 border-t border-charcoal-comfort/5">
        <div className="max-w-3xl mx-auto text-center">
          <div className="bg-white p-12 rounded-card shadow-2xl border border-charcoal-comfort/5">
            <h2 className="font-playfair font-bold text-4xl mb-4 text-charcoal-comfort">Join the Inner Circle</h2>
            <p className="font-inter text-charcoal-comfort/70 mb-8 text-lg">
              Subscribe to receive style guides, decor tips, and early access to new curated drops.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="hello@yourvibe.com"
                className="flex-1 px-6 py-4 rounded-button border border-charcoal-comfort/10 focus:outline-none focus:border-hearth-warmth bg-creamy-base/30 font-inter"
              />
              <button className="bg-charcoal-comfort text-white font-nunito font-bold px-10 py-4 rounded-button hover:bg-hearth-warmth transition-all shadow-md whitespace-nowrap">
                Subscribe
              </button>
            </form>
            <p className="mt-6 text-[10px] text-charcoal-comfort/40 uppercase tracking-widest font-bold">
              Unsubscribe anytime. We respect your peace.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <CartProvider>
        <Router>
          <div className="flex flex-col min-h-screen bg-creamy-base">
            <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:bg-hearth-warmth focus:text-white focus:px-4 focus:py-2 focus:rounded-b-lg focus:left-1/2 focus:-translate-x-1/2 transition-all">
                Skip to content
            </a>
            <Navbar />
            <main id="main-content" className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<ShopPage />} />
                <Route path="/clothing" element={<ShopPage category="clothing" />} />
                <Route path="/decor" element={<ShopPage category="home-decor" />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/lookbook" element={<LookbookPage />} />
                <Route path="/product/:id" element={<ProductDetailPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </CartProvider>
    </ErrorBoundary>
  );
}

export default App;
