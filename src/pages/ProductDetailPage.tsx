import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { products, bundles } from '../data/mockProducts';
import { ShoppingBag, ArrowLeft, Star, Truck, ShieldCheck, Sparkles } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { Skeleton } from '../components/Skeleton';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(products.find(p => p.id === id));
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const foundProduct = products.find(p => p.id === id);
    setProduct(foundProduct);
    if (foundProduct?.sizes) setSelectedSize(foundProduct.sizes[0]);
    if (foundProduct?.colors) setSelectedColor(foundProduct.colors[0]);
    
    // Simulate loading delay
    const timer = setTimeout(() => {
        setIsLoading(false);
        window.scrollTo(0, 0);
    }, 600);
    
    return () => clearTimeout(timer);
  }, [id]);

  if (!product && !isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-creamy-base p-4 page-fade-in">
        <h2 className="font-playfair font-bold text-2xl mb-4 text-charcoal-comfort">Treasure Not Found</h2>
        <Link to="/shop" className="text-hearth-warmth font-nunito font-bold hover:underline">
          Back to Shop
        </Link>
      </div>
    );
  }

  // Find related products (from same bundle or same category)
  const relatedBundle = bundles.find(b => b.items.includes(product?.id || ''));
  const relatedProducts = products
    .filter(p => {
        if (p.id === product?.id) return false;
        if (relatedBundle && relatedBundle.items.includes(p.id)) return true;
        return p.category === product?.category;
    })
    .slice(0, 4);

  return (
    <div className="bg-creamy-base min-h-screen py-12 px-4 page-fade-in">
      <div className="max-w-6xl mx-auto">
        <Link to="/shop" className="inline-flex items-center gap-2 font-nunito font-bold text-charcoal-comfort/60 hover:text-hearth-warmth transition-colors mb-12 group">
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          Back to Collection
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 mb-24">
          {/* Product Image */}
          {isLoading ? (
            <Skeleton className="aspect-[4/5] w-full rounded-card shadow-lg" />
          ) : (
            <div className="relative group">
                <div className="aspect-[4/5] rounded-card overflow-hidden shadow-2xl border border-charcoal-comfort/5 bg-white">
                <img
                    src={product?.image}
                    alt={product?.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                </div>
                {relatedBundle && (
                <div className="absolute top-6 left-6">
                    <span className="bg-white/90 backdrop-blur-sm text-hearth-warmth text-[10px] font-nunito font-bold px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1 uppercase tracking-widest">
                    <Star size={10} fill="currentColor" />
                    Featured in Bundle
                    </span>
                </div>
                )}
            </div>
          )}

          {/* Product Details */}
          <div className="flex flex-col">
            {isLoading ? (
              <div className="space-y-6">
                <Skeleton className="h-4 w-1/4" />
                <Skeleton className="h-12 w-3/4" />
                <Skeleton className="h-8 w-1/3" />
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-12 w-full mt-10" />
              </div>
            ) : (
              <>
                <nav className="text-xs font-inter text-charcoal-comfort/40 mb-6 flex gap-2 uppercase tracking-widest font-bold">
                    <Link to="/" className="hover:text-hearth-warmth transition-colors">Home</Link>
                    <span>/</span>
                    <Link to="/shop" className="hover:text-hearth-warmth transition-colors">{product?.category.replace('-', ' ')}</Link>
                </nav>

                <h1 className="font-playfair font-bold text-4xl md:text-5xl lg:text-6xl text-charcoal-comfort mb-4 leading-tight">
                    {product?.name}
                </h1>

                <div className="flex items-center gap-4 mb-8">
                    <p className="font-nunito font-bold text-3xl text-hearth-warmth">
                    ${product?.price.toFixed(2)}
                    </p>
                    <div className="h-6 w-px bg-charcoal-comfort/10"></div>
                    <div className="flex text-golden-glow">
                        {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                    </div>
                    <span className="text-xs font-inter text-charcoal-comfort/40 font-bold uppercase tracking-widest">(24 Reviews)</span>
                </div>

                <p className="font-inter text-charcoal-comfort/80 text-lg mb-10 leading-relaxed">
                    {product?.description}
                </p>

                {/* Options */}
                <div className="space-y-8 mb-12">
                    {product?.colors && (
                    <div>
                        <h3 className="font-nunito font-bold text-xs uppercase tracking-widest mb-4 text-charcoal-comfort/60">Select Color</h3>
                        <div className="flex gap-3">
                        {product.colors.map(color => (
                            <button
                            key={color}
                            onClick={() => setSelectedColor(color)}
                            className={`px-6 py-2 rounded-button border font-nunito font-bold text-sm transition-all ${
                                selectedColor === color
                                ? 'border-charcoal-comfort bg-charcoal-comfort text-white shadow-md'
                                : 'border-charcoal-comfort/10 bg-white hover:border-hearth-warmth/50'
                            }`}
                            >
                            {color}
                            </button>
                        ))}
                        </div>
                    </div>
                    )}

                    {product?.sizes && (
                    <div>
                        <h3 className="font-nunito font-bold text-xs uppercase tracking-widest mb-4 text-charcoal-comfort/60">Select Size</h3>
                        <div className="flex gap-3">
                        {product.sizes.map(size => (
                            <button
                            key={size}
                            onClick={() => setSelectedSize(size)}
                            className={`w-12 h-12 rounded-button border font-nunito font-bold text-sm flex items-center justify-center transition-all ${
                                selectedSize === size
                                ? 'border-charcoal-comfort bg-charcoal-comfort text-white shadow-md'
                                : 'border-charcoal-comfort/10 bg-white hover:border-hearth-warmth/50'
                            }`}
                            >
                            {size}
                            </button>
                        ))}
                        </div>
                    </div>
                    )}
                </div>

                <button
                    onClick={() => product && addToCart(product)}
                    className="bg-hearth-warmth text-white font-nunito font-bold py-5 rounded-button hover:bg-hearth-warmth/90 transition-all transform hover:scale-[1.01] shadow-xl mb-12 flex items-center justify-center gap-3 group"
                >
                    <ShoppingBag size={20} className="group-hover:rotate-12 transition-transform" />
                    Add to Bag
                </button>

                {/* Value Props */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-charcoal-comfort/10">
                    <div className="flex flex-col gap-2">
                    <Truck size={20} className="text-hearth-warmth" />
                    <h4 className="font-nunito font-bold text-xs uppercase tracking-wider">Fast Shipping</h4>
                    <p className="font-inter text-[10px] text-charcoal-comfort/60 leading-tight">Tracked delivery within 7-12 days.</p>
                    </div>
                    <div className="flex flex-col gap-2">
                    <ShieldCheck size={20} className="text-hearth-warmth" />
                    <h4 className="font-nunito font-bold text-xs uppercase tracking-wider">Secure Payment</h4>
                    <p className="font-inter text-[10px] text-charcoal-comfort/60 leading-tight">100% safe checkout with Stripe.</p>
                    </div>
                    <div className="flex flex-col gap-2">
                    <Sparkles size={20} className="text-hearth-warmth" />
                    <h4 className="font-nunito font-bold text-xs uppercase tracking-wider">Quality Vetted</h4>
                    <p className="font-inter text-[10px] text-charcoal-comfort/60 leading-tight">Curated from the best global suppliers.</p>
                    </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Complete the Look / Related Products */}
        {!isLoading && (
            <section className="pt-24 border-t border-charcoal-comfort/5">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="font-playfair font-bold text-3xl text-charcoal-comfort mb-2">Complete the Look</h2>
                        <p className="font-inter text-charcoal-comfort/60">Items that match this aesthetic perfectly.</p>
                    </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {relatedProducts.map(p => (
                        <ProductCard key={p.id} product={p} />
                    ))}
                </div>
            </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;
