import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, MessageCircle, Heart, Sparkles } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-charcoal-comfort text-creamy-base py-20 px-4 mt-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 md:gap-8">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="inline-block mb-6">
            <img src="/assets/logo-primary-horizontal.png" alt="Charm & Hearth" className="h-12 brightness-0 invert opacity-90" />
          </Link>
          <p className="font-inter text-creamy-base/60 max-w-sm mb-8 leading-relaxed">
            Curating cute, trendy, and aesthetic pieces for you and your home. Join our community of dreamers and decorators to find your next favorite treasure.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-creamy-base/5 flex items-center justify-center hover:bg-hearth-warmth hover:text-white transition-all" aria-label="Instagram">
                <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-creamy-base/5 flex items-center justify-center hover:bg-hearth-warmth hover:text-white transition-all" aria-label="TikTok">
                <MessageCircle size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-creamy-base/5 flex items-center justify-center hover:bg-hearth-warmth hover:text-white transition-all" aria-label="Pinterest">
                <Twitter size={18} />
            </a>
          </div>
        </div>
        
        <div>
          <h4 className="font-playfair font-bold text-xl mb-6 text-hearth-warmth">Shop</h4>
          <ul className="font-nunito space-y-4 text-creamy-base/70">
            <li><Link to="/shop" className="hover:text-hearth-warmth transition-colors">All Treasures</Link></li>
            <li><Link to="/lookbook" className="hover:text-hearth-warmth transition-colors flex items-center gap-1">Lookbook <Sparkles size={12} /></Link></li>
            <li><Link to="/clothing" className="hover:text-hearth-warmth transition-colors">Clothing</Link></li>
            <li><Link to="/decor" className="hover:text-hearth-warmth transition-colors">Home Decor</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-playfair font-bold text-xl mb-6 text-hearth-warmth">Support</h4>
          <ul className="font-nunito space-y-4 text-creamy-base/70">
            <li><a href="#" className="hover:text-hearth-warmth transition-colors">Shipping Policy</a></li>
            <li><a href="#" className="hover:text-hearth-warmth transition-colors">Returns & Exchanges</a></li>
            <li><a href="#" className="hover:text-hearth-warmth transition-colors">FAQs</a></li>
            <li><a href="#" className="hover:text-hearth-warmth transition-colors">Contact Us</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-6xl mx-auto border-t border-white/5 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-creamy-base/40 text-xs font-inter uppercase tracking-widest">
        <p>&copy; {new Date().getFullYear()} Charm & Hearth. Curated with <Heart size={10} className="inline mx-1 text-hearth-warmth" fill="currentColor" /> globally.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-hearth-warmth transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-hearth-warmth transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
