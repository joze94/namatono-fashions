import React, { useState, useMemo } from 'react';
import { Product, PRODUCTS, formatUGX } from '../data/products';
import { Search, ShoppingBag, Eye, Scissors, Filter, Sparkles, Star, Check } from 'lucide-react';

interface CatalogueProps {
  onAddToCart: (product: Product) => void;
  onOpenQuickView: (product: Product) => void;
  onOpenStyleFinder: () => void;
}

export const Catalogue: React.FC<CatalogueProps> = ({
  onAddToCart,
  onOpenQuickView,
  onOpenStyleFinder
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedBudget, setSelectedBudget] = useState<string>('All Budgets');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [addedId, setAddedId] = useState<string | null>(null);

  const categories = ['All', 'African Wear', 'Casual Dresses', 'Party & Evening', 'Workwear & Chic', 'Seasonal Collection'];
  const budgets = ['All Budgets', 'Budget Friendly (< 80k UGX)', 'Mid-Range (80k - 180k UGX)', 'Luxe & Bespoke (180k+ UGX)'];

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((item) => {
      const matchCat = selectedCategory === 'All' || item.category === selectedCategory;
      const matchBudget = selectedBudget === 'All Budgets' || item.budgetTier === selectedBudget;
      const matchSearch = searchQuery.trim() === '' ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchBudget && matchSearch;
    });
  }, [selectedCategory, selectedBudget, searchQuery]);

  const handleQuickAdd = (product: Product) => {
    onAddToCart(product);
    setAddedId(product.id);
    setTimeout(() => {
      setAddedId(null);
    }, 1500);
  };

  return (
    <section id="catalogue" className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-stone-200">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>CURATED FOR EVERY OCCASION & BUDGET</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">
            Explore Namatono Collections
          </h2>
          <p className="text-stone-600 mt-2 max-w-2xl text-sm sm:text-base">
            From easy Sunday casuals and sharp boardroom dresses to show-stopping African Kitenge and evening gowns. All available for store pickup on Dungri Rd or instant Kampala dispatch.
          </p>
        </div>

        <button
          onClick={onOpenStyleFinder}
          className="self-start md:self-auto px-5 py-3 bg-amber-900 hover:bg-amber-800 text-white rounded-xl font-bold text-xs sm:text-sm shadow-md transition flex items-center gap-2 shrink-0"
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>Not sure what suits you? Take Style Quiz</span>
        </button>
      </div>

      {/* Filter Toolbar */}
      <div className="my-8 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          
          {/* Search bar */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              placeholder="Search by name, occasion, fabric (e.g. Ankara, Satin, Kitenge)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-stone-300 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-amber-900 focus:border-amber-900 transition shadow-2xs"
            />
          </div>

          {/* Budget Filter */}
          <div className="md:col-span-7 flex flex-wrap items-center gap-2 justify-start md:justify-end">
            <span className="text-xs font-bold text-stone-500 flex items-center gap-1 shrink-0">
              <Filter className="w-3.5 h-3.5" /> Budget Tier:
            </span>
            {budgets.map((budget) => (
              <button
                key={budget}
                onClick={() => setSelectedBudget(budget)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition shrink-0 ${
                  selectedBudget === budget
                    ? 'bg-amber-900 text-white shadow-xs'
                    : 'bg-white border border-stone-300 text-stone-700 hover:bg-stone-100'
                }`}
              >
                {budget === 'All Budgets' ? 'All Budgets' : budget.split(' (')[0]}
              </button>
            ))}
          </div>

        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 pt-1 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap shrink-0 ${
                selectedCategory === cat
                  ? 'bg-stone-900 text-white shadow-md'
                  : 'bg-stone-200/60 text-stone-700 hover:bg-stone-300/80'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count Banner */}
      <div className="flex items-center justify-between pb-6 text-xs font-bold text-stone-500">
        <span>Showing <strong className="text-stone-900">{filteredProducts.length}</strong> curated outfits</span>
        {(selectedCategory !== 'All' || selectedBudget !== 'All Budgets' || searchQuery !== '') && (
          <button
            onClick={() => {
              setSelectedCategory('All');
              setSelectedBudget('All Budgets');
              setSearchQuery('');
            }}
            className="text-amber-800 hover:underline"
          >
            Reset All Filters
          </button>
        )}
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-stone-300 p-8">
          <p className="font-serif text-2xl font-bold text-stone-800">No outfits match your exact filters</p>
          <p className="text-stone-500 text-sm mt-2 max-w-md mx-auto">
            Try adjusting your budget or search terms. Remember, we also offer custom tailored garments to any budget specification at our Dungri Rd studio!
          </p>
          <button
            onClick={() => {
              setSelectedCategory('All');
              setSelectedBudget('All Budgets');
              setSearchQuery('');
            }}
            className="mt-6 px-6 py-2.5 bg-amber-900 text-white rounded-xl text-xs font-bold"
          >
            Show All Products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-xl transition duration-300 flex flex-col group"
            >
              {/* Image Container */}
              <div className="relative aspect-3/4 overflow-hidden bg-stone-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500"
                />
                
                {/* Badge */}
                {product.badge && (
                  <span className="absolute top-3 left-3 px-2.5 py-1 bg-stone-900/90 backdrop-blur-xs text-white rounded-md text-[11px] font-bold shadow-sm">
                    {product.badge}
                  </span>
                )}

                {/* Custom Tailoring Tag */}
                {product.isCustomizable && (
                  <span className="absolute bottom-3 left-3 px-2.5 py-1 bg-amber-900/95 text-amber-100 rounded-md text-[10px] font-bold flex items-center gap-1 shadow-sm">
                    <Scissors className="w-3 h-3 text-amber-400" />
                    Custom Alterations Available
                  </span>
                )}

                {/* Quick View Hover overlay */}
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center p-4">
                  <button
                    onClick={() => onOpenQuickView(product)}
                    className="px-4 py-2.5 bg-white text-stone-900 rounded-xl text-xs font-bold shadow-lg flex items-center gap-1.5 hover:bg-amber-50 transform translate-y-2 group-hover:translate-y-0 transition"
                  >
                    <Eye className="w-4 h-4 text-amber-800" />
                    <span>View Details & Sizes</span>
                  </button>
                </div>
              </div>

              {/* Info Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between text-xs text-stone-500 mb-1.5">
                    <span className="font-bold text-amber-800 uppercase tracking-wider">{product.category}</span>
                    <div className="flex items-center gap-1 text-stone-700">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span className="font-bold">{product.rating}</span>
                      <span className="text-stone-400">({product.reviewsCount})</span>
                    </div>
                  </div>

                  <h3 className="font-serif text-lg font-bold text-stone-900 group-hover:text-amber-900 transition leading-snug">
                    {product.name}
                  </h3>

                  <p className="text-xs text-stone-600 line-clamp-2 mt-1.5">
                    {product.description}
                  </p>
                </div>

                {/* Price & Action */}
                <div className="pt-3 border-t border-stone-100 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="text-xs text-stone-400 block font-medium">Price (UGX)</span>
                      <span className="font-bold text-lg text-stone-900">
                        {formatUGX(product.price)}
                      </span>
                      {product.originalPrice && (
                        <span className="text-xs text-stone-400 line-through ml-2">
                          {formatUGX(product.originalPrice)}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-stone-100 text-stone-600">
                      {product.budgetTier.split(' (')[0]}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => onOpenQuickView(product)}
                      className="w-full py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-xl text-xs font-bold transition"
                    >
                      Inspect Fit
                    </button>
                    <button
                      onClick={() => handleQuickAdd(product)}
                      disabled={addedId === product.id}
                      className={`w-full py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1 shadow-xs ${
                        addedId === product.id
                          ? 'bg-emerald-600 text-white'
                          : 'bg-amber-900 hover:bg-amber-800 text-white'
                      }`}
                    >
                      {addedId === product.id ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Added!</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Add to Cart</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      )}

    </section>
  );
};
