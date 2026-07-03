export interface BoutiqueInsight {
  name: string;
  neighborhood: string;
  specialty: string;
  priceRange: string;
  highlights: string;
  comparisonToNamatono: string;
}

export const SIMILAR_BOUTIQUES_GUIDE: BoutiqueInsight[] = [
  {
    name: 'Bold in Africa (Kisementi)',
    neighborhood: 'Kisementi / Acacia Mall area',
    specialty: 'Pan-African designer apparel & accessories',
    priceRange: 'UGX 180,000 - 650,000+ (High End)',
    highlights: 'Multi-brand retail concept housing over 30 award-winning designers across Uganda, Kenya, Rwanda, and Nigeria.',
    comparisonToNamatono: 'While Bold focuses on high-ticket luxury designer curation, Namatono offers tailored everyday wear and custom fittings at accessible budget tiers starting under UGX 80k.'
  },
  {
    name: 'Kwesh by Juliana Nasasira',
    neighborhood: 'Kololo',
    specialty: 'Minimalist contemporary tailored womenswear',
    priceRange: 'UGX 250,000 - 800,000+ (Designer Luxe)',
    highlights: 'Famous for clean architectural lines, sophisticated neutral palettes, and immaculate executive tailoring.',
    comparisonToNamatono: 'Kwesh excels in luxury corporate minimalism; Namatono complements this by offering vibrant Kitenge fusion wear, celebratory party dresses, and rapid in-store alterations.'
  },
  {
    name: 'Arapapa by Santa Anzo',
    neighborhood: 'Bugolobi / Kampala Hub',
    specialty: 'Pioneering Ugandan Afro-fusion haute couture',
    priceRange: 'UGX 300,000+ (Couture & Bespoke)',
    highlights: 'One of Kampala’s most iconic legacy fashion houses celebrating bold identity and international runway showcase standards.',
    comparisonToNamatono: 'Arapapa is ideal for high-end runway statements. Namatono translates that rich Ugandan cultural pride into wearable, everyday chic and approachable boutique pricing.'
  },
  {
    name: 'Kai Divo Corp (KDC)',
    neighborhood: 'Ntinda / Bukoto',
    specialty: 'Avant-garde red carpet gowns & bridal wear',
    priceRange: 'UGX 400,000 - 2,500,000+ (Bridal & Red Carpet)',
    highlights: 'Celebrated for theatrical red carpet gowns, wedding reception dresses, and show-stopping celebrity styling.',
    comparisonToNamatono: 'For everyday wedding guest attire, brunch casuals, and quick custom measurements without months of waiting, Namatono on Dungri Rd is your reliable local boutique.'
  },
  {
    name: 'Curated Boutique Hubs (Wandegeya & Nakasero)',
    neighborhood: 'Wandegeya / Kampala Road',
    specialty: 'Imported trendy casual wear & fast fashion',
    priceRange: 'UGX 40,000 - 120,000 (Budget to Mid)',
    highlights: 'High-energy shopping districts packed with imported ready-to-wear pieces, denim, and trendy tops.',
    comparisonToNamatono: 'Unlike standard commercial racks, Namatono combines accessible pricing with personalized custom fitting services, dedicated styling advice, and verified stock via +256 708 292391.'
  }
];

export const KAMAPALA_FASHION_TIPS = [
  {
    title: 'Fabric Choice for Kampala Weather',
    description: 'Kampala enjoys tropical sunshine with seasonal afternoon rains. Lightweight cottons, breathable Kitenge wax prints, and natural linen blends are essential for staying cool and chic.'
  },
  {
    title: 'The Art of Custom Fitting',
    description: 'Off-the-rack dresses often need subtle waist or hem adjustments. At Namatono Fashions on Dungri Rd, in-store shopping includes complimentary measurement checks by expert tailors.'
  },
  {
    title: 'Navigating Kampala Delivery',
    description: 'For instant urgent outfits across central Kampala (Kololo, Nakasero, Bukoto), safe trusted Boda Boda dispatch gets your dress to your door within 45–90 minutes!'
  }
];
