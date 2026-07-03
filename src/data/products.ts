export interface Product {
  id: string;
  name: string;
  category: 'African Wear' | 'Casual Dresses' | 'Party & Evening' | 'Workwear & Chic' | 'Seasonal Collection';
  budgetTier: 'Budget Friendly (< 80k UGX)' | 'Mid-Range (80k - 180k UGX)' | 'Luxe & Bespoke (180k+ UGX)';
  price: number; // in UGX
  originalPrice?: number;
  image: string;
  description: string;
  features: string[];
  sizes: string[];
  inStock: boolean;
  isCustomizable: boolean;
  badge?: string;
  rating: number;
  reviewsCount: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'nam-01',
    name: 'Royal Emerald Ankara Peplum Set',
    category: 'African Wear',
    budgetTier: 'Mid-Range (80k - 180k UGX)',
    price: 145000,
    originalPrice: 170000,
    image: 'https://images.pexels.com/photos/37550211/pexels-photo-37550211.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    description: 'Vibrant, authentic wax print 2-piece peplum top and tailored pencil skirt. Designed with rich emerald and golden motifs perfect for Sunday service, traditional introductory ceremonies (Kwanjula guests), or chic weekend gatherings.',
    features: [
      '100% Premium African Cotton Wax Print',
      'Flattering tailored waistline with detachable matching belt',
      'Custom adjustment available at Dungri Rd store',
      'Breathable fabric ideal for Kampala weather'
    ],
    sizes: ['UK 8', 'UK 10', 'UK 12', 'UK 14', 'UK 16', 'Custom Tailored'],
    inStock: true,
    isCustomizable: true,
    badge: 'Bestseller 🔥',
    rating: 4.9,
    reviewsCount: 38
  },
  {
    id: 'nam-02',
    name: 'Kampala Sunset Satin Wrap Gown',
    category: 'Party & Evening',
    budgetTier: 'Luxe & Bespoke (180k+ UGX)',
    price: 220000,
    image: 'https://images.pexels.com/photos/11189023/pexels-photo-11189023.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    description: 'An exquisitely draped luxe silk-satin evening dress featuring a subtle side slit and adjustable wrap silhouette. Turn heads at gala dinners, weddings, and high-society Kampala soirées.',
    features: [
      'Luxurious heavy-drape woven satin',
      'Adjustable wrap bodice for custom bust & waist contouring',
      'Concealed zip & reinforced French seams',
      'Complimentary steam fitting in store'
    ],
    sizes: ['UK 8', 'UK 10', 'UK 12', 'UK 14', 'UK 16', 'UK 18'],
    inStock: true,
    isCustomizable: true,
    badge: 'Red Carpet Ready ✨',
    rating: 5.0,
    reviewsCount: 24
  },
  {
    id: 'nam-03',
    name: 'Breezy Dungri Floral Tiered Sundress',
    category: 'Casual Dresses',
    budgetTier: 'Budget Friendly (< 80k UGX)',
    price: 68000,
    originalPrice: 85000,
    image: 'https://images.pexels.com/photos/20164324/pexels-photo-20164324.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description: 'Lightweight, effortless floral dress with smocked bodice and adjustable straps. Perfect for sunny afternoon brunches at Acacia Mall or casual lakefront escapes.',
    features: [
      'Super-soft viscose rayon blend',
      'Elastic smocked back for comfort & stretch',
      'Deep side pockets for essentials',
      'Machine washable & quick drying'
    ],
    sizes: ['Free Size (Fits UK 8 - 14)', 'Plus Size (Fits UK 16 - 20)'],
    inStock: true,
    isCustomizable: false,
    badge: 'Everyday Comfort 🌸',
    rating: 4.7,
    reviewsCount: 52
  },
  {
    id: 'nam-04',
    name: 'Victoria Indigo Kitenge Maxi Dress',
    category: 'African Wear',
    budgetTier: 'Mid-Range (80k - 180k UGX)',
    price: 160000,
    image: 'https://images.pexels.com/photos/28988327/pexels-photo-28988327.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description: 'A stately floor-length Kitenge gown with bold geometric patterns and puff sleeves. Designed to bridge traditional Ugandan elegance with contemporary runway flair.',
    features: [
      'Stiffened collar and statement puff shoulders',
      'Fully lined interior for smooth wear',
      'Includes matching headwrap (Dhuku) fabric piece',
      'Ideal for wedding guests & cultural celebrations'
    ],
    sizes: ['UK 10', 'UK 12', 'UK 14', 'UK 16', 'Custom Tailored'],
    inStock: true,
    isCustomizable: true,
    badge: 'Staff Pick ⭐',
    rating: 4.9,
    reviewsCount: 31
  },
  {
    id: 'nam-05',
    name: 'Kololo Power Executive Suit Dress',
    category: 'Workwear & Chic',
    budgetTier: 'Mid-Range (80k - 180k UGX)',
    price: 135000,
    image: 'https://images.pexels.com/photos/34841883/pexels-photo-34841883.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description: 'Sharp, sophisticated double-breasted midi dress in royal navy blue. Command respect in boardroom presentations, corporate meetings, or diplomatic conferences across Kampala.',
    features: [
      'Wrinkle-resistant premium crepe fabric',
      'Gold-embossed decorative buttons',
      'Modest knee-length hemline with back kick pleat',
      'Dry-clean recommended for lasting shape'
    ],
    sizes: ['UK 8', 'UK 10', 'UK 12', 'UK 14', 'UK 16'],
    inStock: true,
    isCustomizable: true,
    rating: 4.8,
    reviewsCount: 19
  },
  {
    id: 'nam-06',
    name: 'Nakasero Terracotta Pleated Midi',
    category: 'Casual Dresses',
    budgetTier: 'Budget Friendly (< 80k UGX)',
    price: 75000,
    image: 'https://images.pexels.com/photos/3762938/pexels-photo-3762938.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description: 'Chic sleeveless burnt-orange pleated dress that transitions effortlessly from day meetings to evening coffee dates. Features accordion pleats that move beautifully as you walk.',
    features: [
      'Permanent heat-set pleats that never lose structure',
      'Included braided faux-leather waist belt',
      'Breathable lightweight chiffon overlay',
      'Available for instant Boda delivery within Kampala'
    ],
    sizes: ['UK 8', 'UK 10', 'UK 12', 'UK 14'],
    inStock: true,
    isCustomizable: false,
    badge: 'Great Value 💰',
    rating: 4.6,
    reviewsCount: 44
  },
  {
    id: 'nam-07',
    name: 'Midnight Sequin Cocktail Dress',
    category: 'Party & Evening',
    budgetTier: 'Luxe & Bespoke (180k+ UGX)',
    price: 260000,
    originalPrice: 295000,
    image: 'https://images.pexels.com/photos/18783213/pexels-photo-18783213.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    description: 'Glamorous hand-stitched sequin evening dress in deep onyx and metallic silver. Tailored to illuminate ballroom floors and special birthday milestones.',
    features: [
      'High-density sequins securely locked on soft jersey backing',
      'Stretch interior lining prevents skin irritation',
      'Figure-hugging mermaid silhouette',
      'Available for free custom length alterations at Dungri Rd'
    ],
    sizes: ['UK 8', 'UK 10', 'UK 12', 'UK 14', 'Custom Tailored'],
    inStock: true,
    isCustomizable: true,
    badge: 'Limited Edition 💎',
    rating: 5.0,
    reviewsCount: 16
  },
  {
    id: 'nam-08',
    name: 'Entebbe Resort Linen Co-Ord Set',
    category: 'Seasonal Collection',
    budgetTier: 'Mid-Range (80k - 180k UGX)',
    price: 110000,
    image: 'https://images.pexels.com/photos/28375903/pexels-photo-28375903.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    description: 'Relaxed yet refined 100% natural linen 2-piece set featuring wide-leg palazzo pants and a matching relaxed button-down tunic. The ultimate weekend resort wear.',
    features: [
      'Natural organic linen with superior breathability',
      'Elastic waistband with drawstring toggle on trousers',
      'Versatile: wear together or mix & match separates',
      'Pre-shrunk fabric'
    ],
    sizes: ['UK 10', 'UK 12', 'UK 14', 'UK 16', 'UK 18'],
    inStock: true,
    isCustomizable: false,
    rating: 4.8,
    reviewsCount: 27
  },
  {
    id: 'nam-09',
    name: 'Contemporary Gomesi Fusion Gown',
    category: 'African Wear',
    budgetTier: 'Luxe & Bespoke (180k+ UGX)',
    price: 320000,
    image: 'https://images.pexels.com/photos/9541103/pexels-photo-9541103.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description: 'An innovative modern homage to the traditional Ugandan Gomesi. Combines rich silk brocade with structured shoulder peaks and an integrated metallic sash for modern ceremonial grandeur.',
    features: [
      'Modern light-weight silk brocade with golden threads',
      'Integrated sash structure without cumbersome heavy layers',
      'Bespoke fitting guaranteed within 48 hours',
      'Exclusive Namatono signature design'
    ],
    sizes: ['Custom Tailored Only (In-Store or Measurements)'],
    inStock: true,
    isCustomizable: true,
    badge: 'Signature Masterpiece 👑',
    rating: 5.0,
    reviewsCount: 41
  }
];

export const formatUGX = (amount: number): string => {
  return new Intl.NumberFormat('en-UG', {
    style: 'currency',
    currency: 'UGX',
    maximumFractionDigits: 0
  }).format(amount).replace('UGX', 'UGX ');
};
