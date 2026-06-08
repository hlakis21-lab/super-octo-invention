import React, { useState } from 'react';
import { useCart } from '../hooks/useCart';
import { Link } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import StripePaymentForm from '../components/StripePaymentForm';

// Initialize Stripe with test key
const stripePromise = loadStripe('pk_test_TYooMQauvdEDq54NiTphI7jx');

const CheckoutPage: React.FC = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const [isOrdered, setIsOrdered] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    state: '',
    zip: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePaymentSuccess = () => {
    setIsOrdered(true);
    clearCart();
  };

  if (isOrdered) {
    return (
      <div className="bg-creamy-base min-h-screen py-20 px-4 flex flex-col items-center text-center">
        <div className="w-20 h-20 bg-sage-whisper text-white rounded-full flex items-center justify-center text-4xl mb-8">
          ✓
        </div>
        <h1 className="font-playfair font-bold text-4xl mb-6 text-charcoal-comfort">Thank You for Your Order!</h1>
        <p className="font-inter text-charcoal-comfort/60 mb-8 max-w-md">
          Your treasures are being prepared with care. We've sent a confirmation email to <span className="font-bold">{formData.email}</span> with your order details.
        </p>
        <Link to="/" className="bg-hearth-warmth text-white font-nunito font-bold px-8 py-3 rounded-button hover:bg-hearth-warmth/90 transition-all hover:scale-105 shadow-md">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-creamy-base min-h-screen py-20 px-4 page-fade-in">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h2 className="font-playfair font-bold text-3xl mb-8 text-charcoal-comfort">Shipping Information</h2>
          <form className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-nunito font-bold text-sm mb-2 text-charcoal-comfort">First Name</label>
                <input 
                  required 
                  type="text" 
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  placeholder="Jane"
                  className="w-full px-4 py-3 rounded-button border border-charcoal-comfort/10 focus:outline-none focus:border-hearth-warmth bg-white transition-colors" 
                />
              </div>
              <div>
                <label className="block font-nunito font-bold text-sm mb-2 text-charcoal-comfort">Last Name</label>
                <input 
                  required 
                  type="text" 
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  placeholder="Doe"
                  className="w-full px-4 py-3 rounded-button border border-charcoal-comfort/10 focus:outline-none focus:border-hearth-warmth bg-white transition-colors" 
                />
              </div>
            </div>
            
            <div>
              <label className="block font-nunito font-bold text-sm mb-2 text-charcoal-comfort">Email Address</label>
              <input 
                required 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="jane@example.com"
                className="w-full px-4 py-3 rounded-button border border-charcoal-comfort/10 focus:outline-none focus:border-hearth-warmth bg-white transition-colors" 
              />
            </div>
            
            <div>
              <label className="block font-nunito font-bold text-sm mb-2 text-charcoal-comfort">Address</label>
              <input 
                required 
                type="text" 
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                placeholder="123 Cozy Lane"
                className="w-full px-4 py-3 rounded-button border border-charcoal-comfort/10 focus:outline-none focus:border-hearth-warmth bg-white transition-colors" 
              />
            </div>
            
            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-1">
                <label className="block font-nunito font-bold text-sm mb-2 text-charcoal-comfort">City</label>
                <input 
                  required 
                  type="text" 
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  placeholder="Hearthtown"
                  className="w-full px-4 py-3 rounded-button border border-charcoal-comfort/10 focus:outline-none focus:border-hearth-warmth bg-white transition-colors" 
                />
              </div>
              <div>
                <label className="block font-nunito font-bold text-sm mb-2 text-charcoal-comfort">State</label>
                <input 
                  required 
                  type="text" 
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  placeholder="ST"
                  className="w-full px-4 py-3 rounded-button border border-charcoal-comfort/10 focus:outline-none focus:border-hearth-warmth bg-white transition-colors" 
                />
              </div>
              <div>
                <label className="block font-nunito font-bold text-sm mb-2 text-charcoal-comfort">ZIP</label>
                <input 
                  required 
                  type="text" 
                  name="zip"
                  value={formData.zip}
                  onChange={handleInputChange}
                  placeholder="12345"
                  className="w-full px-4 py-3 rounded-button border border-charcoal-comfort/10 focus:outline-none focus:border-hearth-warmth bg-white transition-colors" 
                />
              </div>
            </div>
          </form>

          <Elements stripe={stripePromise}>
            <StripePaymentForm total={cartTotal} onSuccess={handlePaymentSuccess} />
          </Elements>
        </div>
        
        <div className="lg:pl-12">
          <div className="bg-white p-8 rounded-card shadow-sm border border-charcoal-comfort/5 h-fit sticky top-8">
            <h2 className="font-playfair font-bold text-2xl mb-8 text-charcoal-comfort">Your Order</h2>
            <div className="space-y-4 mb-8 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
              {cart.map(item => (
                <div key={item.id} className="flex justify-between items-center gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 border border-charcoal-comfort/5">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="font-inter font-bold text-sm text-charcoal-comfort">{item.name}</p>
                      <p className="font-inter text-xs text-charcoal-comfort/60">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <span className="font-inter text-sm font-bold text-charcoal-comfort">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              {cart.length === 0 && (
                <p className="font-inter text-sm text-charcoal-comfort/40 text-center py-4">Your bag is empty.</p>
              )}
            </div>
            
            <div className="border-t border-charcoal-comfort/10 pt-6 space-y-3">
              <div className="flex justify-between font-inter text-sm text-charcoal-comfort/70">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-inter text-sm text-charcoal-comfort/70">
                <span>Shipping</span>
                <span className="text-sage-whisper font-bold uppercase text-xs tracking-widest">Free</span>
              </div>
              <div className="flex justify-between font-playfair font-bold text-2xl pt-4 text-charcoal-comfort">
                <span>Total</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
            </div>

            <div className="mt-8 bg-creamy-base/50 p-4 rounded-lg border border-charcoal-comfort/5">
                <p className="font-inter text-[10px] text-charcoal-comfort/60 leading-relaxed">
                    By completing your purchase, you agree to Charm & Hearth's Terms of Service and Privacy Policy. All orders are processed securely.
                </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
