import { Product } from '../types/product';

export const products: Product[] = [
  // Garden Picnic (Cottagecore)
  {
    id: 'cc-cami',
    name: 'Floral Lace Cami Top',
    description: 'A delicate lace-trimmed camisole featuring a soft floral print and adjustable straps. Perfectly captures the cottagecore aesthetic.',
    price: 21.00,
    image: 'https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&q=80&w=800',
    category: 'clothing',
    tags: ['cottagecore', 'lace', 'floral'],
    sizes: ['S', 'M', 'L'],
    colors: ['Vintage Floral', 'Cream']
  },
  {
    id: 'cc-necklace',
    name: 'Dainty Pressed Flower Necklace',
    description: 'A real dried flower preserved in a crystal-clear glass pendant. Hanging from a thin gold-plated chain.',
    price: 12.00,
    image: 'https://images.unsplash.com/photo-1535633302703-b0703af7b41f?auto=format&fit=crop&q=80&w=800',
    category: 'jewelry',
    tags: ['cottagecore', 'jewelry', 'flower']
  },
  {
    id: 'cc-vase',
    name: 'Glass Mushroom Bud Vase',
    description: 'A whimsical mushroom-shaped vase made from recycled glass. Ideal for displaying small garden clippings.',
    price: 18.00,
    image: 'https://images.unsplash.com/photo-1534073828943-f801091bb18c?auto=format&fit=crop&q=80&w=800',
    category: 'home-decor',
    tags: ['cottagecore', 'decor', 'mushroom']
  },

  // Soft Coquette
  {
    id: 'cq-corset',
    name: 'Satin Ribbon Corset Top',
    description: 'Romantic satin top with adjustable ribbon lacing and delicate bow details. Structured for a flattering silhouette.',
    price: 27.00,
    image: 'https://images.unsplash.com/photo-1572804013307-a9a111dbad2c?auto=format&fit=crop&q=80&w=800',
    category: 'clothing',
    tags: ['coquette', 'satin', 'corset'],
    sizes: ['XS', 'S', 'M', 'L']
  },
  {
    id: 'cq-earrings',
    name: 'Pearl Heart Stud Earrings',
    description: 'Sweet heart-shaped studs featuring shimmering faux pearls in a gold-tone setting.',
    price: 9.00,
    image: 'https://images.unsplash.com/photo-1581333100576-b73bdbd7971e?auto=format&fit=crop&q=80&w=800',
    category: 'jewelry',
    tags: ['coquette', 'pearl', 'heart']
  },
  {
    id: 'cq-pouch',
    name: 'Mini Quilted Strawberry Pouch',
    description: 'Small, adorable quilted pouch with an embroidered strawberry. Perfect for holding lipstick and small treasures.',
    price: 12.00,
    image: 'https://images.unsplash.com/photo-1566150905458-1bf1fd113f0d?auto=format&fit=crop&q=80&w=800',
    category: 'jewelry',
    tags: ['coquette', 'accessory', 'pouch']
  },

  // Y2K Butterfly
  {
    id: 'yk-tee',
    name: 'Butterfly Graphic Baby Tee',
    description: 'A tight-fit, cropped baby tee with a nostalgic butterfly graphic. Pure Y2K vibes.',
    price: 18.00,
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=800',
    category: 'clothing',
    tags: ['Y2K', 'butterfly', 'babytee'],
    sizes: ['S', 'M', 'L']
  },
  {
    id: 'yk-shades',
    name: 'Tinted Rimless Sunglasses',
    description: 'Classic rimless sunnies with a soft blue tint and silver hardware. Essential for any Y2K look.',
    price: 15.00,
    image: 'https://images.unsplash.com/photo-1572451479139-6a308211d8be?auto=format&fit=crop&q=80&w=800',
    category: 'jewelry',
    tags: ['Y2K', 'shades', 'accessory']
  },
  {
    id: 'yk-strap',
    name: 'Beaded Phone Charm Strap',
    description: 'Handmade phone strap with colorful beads and a small butterfly charm. Attaches to any phone case.',
    price: 10.00,
    image: 'https://images.unsplash.com/photo-1601054704854-1a2e79dac4d3?auto=format&fit=crop&q=80&w=800',
    category: 'jewelry',
    tags: ['Y2K', 'accessory', 'beads']
  },

  // Extra trending items from research
  {
    id: 'tr-nightlight',
    name: 'Aesthetic Mushroom Night Light',
    description: 'Soft-glow LED mushroom light. Adds a magical, cozy touch to any room.',
    price: 24.00,
    image: 'https://images.unsplash.com/photo-1534073828943-f801091bb18c?auto=format&fit=crop&q=80&w=800',
    category: 'home-decor',
    tags: ['trending', 'mushroom', 'lighting']
  },
  {
    id: 'tr-skirt',
    name: 'Floral Mini Skirt',
    description: 'Flowy mini skirt with a high waist and delicate floral pattern. Features a side slit for movement.',
    price: 28.00,
    image: 'https://images.unsplash.com/photo-1612336307429-8a898d10e223?auto=format&fit=crop&q=80&w=800',
    category: 'clothing',
    tags: ['trending', 'floral', 'skirt'],
    sizes: ['XS', 'S', 'M', 'L']
  }
];

export const bundles = [
  {
    id: 'b-garden-picnic',
    name: 'Garden Picnic Bundle',
    description: 'The complete cottagecore look: Floral Cami, Flower Necklace, and Mushroom Bud Vase.',
    price: 42.00,
    items: ['cc-cami', 'cc-necklace', 'cc-vase'],
    category: 'clothing'
  },
  {
    id: 'b-soft-coquette',
    name: 'Soft Coquette Kit',
    description: 'Embrace your romantic side with the Satin Corset, Pearl Hearts, and Strawberry Pouch.',
    price: 37.50,
    items: ['cq-corset', 'cq-earrings', 'cq-pouch'],
    category: 'clothing'
  },
  {
    id: 'b-y2k-butterfly',
    name: 'Y2K Butterfly Bundle',
    description: 'Pure nostalgic vibes with the Butterfly Tee, Tinted Shades, and Phone Charm.',
    price: 35.00,
    items: ['yk-tee', 'yk-shades', 'yk-strap'],
    category: 'clothing'
  }
];
