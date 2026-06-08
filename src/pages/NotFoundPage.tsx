import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

const NotFoundPage: React.FC = () => {
  return (
    <div className="bg-creamy-base min-h-[80vh] flex flex-col items-center justify-center px-4 text-center">
      <h1 className="font-playfair font-bold text-9xl text-hearth-warmth mb-4 opacity-20">404</h1>
      <h2 className="font-playfair font-bold text-4xl mb-6 text-charcoal-comfort">Lost in the Woods?</h2>
      <p className="font-inter text-charcoal-comfort/60 mb-10 max-w-md">
        The page you are looking for doesn't exist. It might have been moved or is hidden deep within our curated collection.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <Link 
          to="/" 
          className="bg-hearth-warmth text-white font-nunito font-bold px-8 py-3 rounded-button hover:bg-hearth-warmth/90 transition-all flex items-center justify-center gap-2 shadow-lg"
        >
          <Home size={18} />
          Go Home
        </Link>
        <button 
          onClick={() => window.history.back()}
          className="bg-white text-charcoal-comfort border border-charcoal-comfort/10 font-nunito font-bold px-8 py-3 rounded-button hover:bg-creamy-base transition-all flex items-center justify-center gap-2"
        >
          <ArrowLeft size={18} />
          Go Back
        </button>
      </div>
    </div>
  );
};

export default NotFoundPage;
