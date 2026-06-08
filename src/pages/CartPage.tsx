import React, { useState, useEffect } from 'react';
import { useCart } from '../hooks/useCart';
import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight, Minus, Plus, ShieldCheck } from 'lucide-react';
import { Skeleton } from '../components/Skeleton';

const CartPage: React.FC = () => {
  const { cart, cartTotal, removeFromCart, updateQuantity } = useCart();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (cart.length === 0 && !isLoading) {
    return (
      <div className="bg-creamy-base min-h-[70vh] py-20 px-4 flex flex-col items-center justify-center text-center page-fade-in">
        <div className="w-24 h-24 bg-sage-whisper/20 text-sage-whisper rounded-full flex items-center justify-center mb-8">
            <ShoppingBag size={48} />
        </div>
        <h1 className="font-playfair font-bold text-4xl mb-4 text-charcoal-comfort">Your bag is empty</h1>
        <p className="font-inter text-charcoal-comfort/60 mb-10 max-w-xs">Looks like you haven't added any curated treasures to your collection yet.</p>
        <Link to="/shop" className="bg-hearth-warmth text-white font-nunito font-bold px-10 py-4 rounded-button hover:bg-hearth-warmth/90 transition-all hover:scale-105 shadow-lg">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-creamy-base min-h-screen py-16 px-4 page-fade-in">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-12 border-b border-charcoal-comfort/5 pb-8">
            <h1 className="font-playfair font-bold text-4xl text-charcoal-comfort">Your Shopping Bag</h1>
            {!isLoading && (
                <span className="font-nunito font-bold text-charcoal-comfort/40 uppercase tracking-[0.2em] text-xs">
                    {cart.length} {cart.length === 1 ? 'Item' : 'Items'}
                </span>
            )}
          </div>
          
          <div className="space-y-8">
            {isLoading ? (
              [1, 2].map(i => (
                <div key={i} className="flex gap-6 items-center p-6 bg-white rounded-card border border-charcoal-comfort/5">
                    <Skeleton className="w-32 h-32 rounded-lg flex-shrink-0" />
                    <div className="flex-grow space-y-3">
                        <Skeleton className="h-6 w-1/2" />
                        <Skeleton className="h-4 w-1/4" />
                    </div>
                </div>
              ))
            ) : (
              cart.map(item => (
                <div key={item.id} className="group bg-white p-6 rounded-card shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row gap-6 items-center border border-charcoal-comfort/5">
                  <div className="w-32 h-32 rounded-lg overflow-hidden flex-shrink-0 border border-charcoal-comfort/5">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="flex-grow text-center sm:text-left">
                    <h3 className="font-playfair font-bold text-2xl mb-2 text-charcoal-comfort">{item.name}</h3>
                    <p className="text-hearth-warmth font-nunito font-bold text-lg mb-1">${item.price.toFixed(2)}</p>
                    <p className="text-charcoal-comfort/40 text-[10px] font-inter uppercase tracking-widest font-bold">Category: {item.category.replace('-', ' ')}</p>
                  </div>
                  
                  <div className="flex items-center gap-8">
                    <div className="flex items-center bg-creamy-base rounded-button px-2 py-1 border border-charcoal-comfort/5">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2 hover:text-hearth-warmth transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-8 text-center font-nunito font-bold text-charcoal-comfort">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 hover:text-hearth-warmth transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-charcoal-comfort/20 hover:text-hearth-warmth transition-colors p-2"
                      aria-label="Remove item"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
          
          {!isLoading && (
            <Link to="/shop" className="inline-flex items-center gap-2 mt-12 font-nunito font-bold text-charcoal-comfort/60 hover:text-hearth-warmth transition-colors group">
              <ShoppingBag size={18} className="group-hover:-rotate-12 transition-transform" />
              Continue Shopping
            </Link>
          )}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-card shadow-2xl border border-charcoal-comfort/5 sticky top-24">
            <h2 className="font-playfair font-bold text-2xl mb-8 text-charcoal-comfort">Order Summary</h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between font-inter text-charcoal-comfort/60 text-sm">
                <span>Subtotal</span>
                {isLoading ? <Skeleton className="h-4 w-16" /> : <span className="font-bold text-charcoal-comfort">${cartTotal.toFixed(2)}</span>}
              </div>
              <div className="flex justify-between font-inter text-charcoal-comfort/60 text-sm">
                <span>Shipping</span>
                <span className="text-sage-whisper font-bold uppercase text-[10px] tracking-widest bg-sage-whisper/10 px-2 py-1 rounded">Free</span>
              </div>
              <div className="flex justify-between font-inter text-charcoal-comfort/60 text-sm">
                <span>Estimated Tax</span>
                <span className="font-bold text-charcoal-comfort">$0.00</span>
              </div>
              
              <div className="border-t border-charcoal-comfort/10 pt-6 flex justify-between items-baseline">
                <span className="font-playfair font-bold text-xl text-charcoal-comfort">Total</span>
                {isLoading ? <Skeleton className="h-8 w-24" /> : <span className="font-playfair font-bold text-3xl text-hearth-warmth">${cartTotal.toFixed(2)}</span>}
              </div>
            </div>

            <Link
              to="/checkout"
              className="group flex items-center justify-center gap-3 w-full bg-charcoal-comfort text-white font-nunito font-bold py-5 rounded-button hover:bg-hearth-warmth transition-all shadow-xl hover:scale-[1.02] disabled:opacity-50"
            >
              Go to Checkout
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <div className="mt-10 pt-8 border-t border-charcoal-comfort/5">
                <div className="flex items-center gap-3 text-charcoal-comfort/40 mb-6 justify-center">
                    <ShieldCheck size={18} />
                    <span className="text-[10px] uppercase tracking-[0.2em] font-bold font-inter">Secure Transaction</span>
                </div>
                <div className="flex items-center gap-6 justify-center grayscale opacity-40">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-3" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-2" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-5" />
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
