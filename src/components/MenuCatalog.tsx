import { useState } from 'react';
import { Search, Plus, SlidersHorizontal, Utensils, X } from 'lucide-react';
import {
  CATEGORIES,
  CategoryId,
  formatKES,
  IMAGES,
  MENU_ITEMS,
  MenuItem,
} from '../data/menuData';

interface MenuCatalogProps {
  activeCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
  onCustomizeItem: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
}

function MenuCardVisual({ item }: { item: MenuItem }) {
  const [imgError, setImgError] = useState(false);

  if (item.visualType === 'sauce') {
    return (
      <div className="w-full h-full bg-[#F8F7F5] flex items-center justify-center p-6">
        <div className="grid grid-cols-2 gap-3 w-full max-w-[200px]">
          {[
            { label: 'Signature', color: '#E4002B' },
            { label: 'Honey BBQ', color: '#6E2618' },
            { label: 'Ranch', color: '#EAE6DF' },
            { label: 'Mustard', color: '#D99B26' },
          ].map((cup) => (
            <div
              key={cup.label}
              className="flex flex-col items-center justify-center rounded-xl bg-white border border-[#E6E3DD] py-3 px-2 shadow-xs"
            >
              <span
                className="w-8 h-8 rounded-full border border-black/10 mb-1.5"
                style={{ backgroundColor: cup.color }}
                aria-hidden="true"
              />
              <span className="text-[11px] font-semibold text-[#202124] whitespace-nowrap">
                {cup.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (item.visualType === 'drink') {
    return (
      <div className="w-full h-full bg-[#F8F7F5] flex items-center justify-center p-6">
        <div className="flex items-end gap-4">
          <div className="w-16 h-28 rounded-t-lg rounded-b-xl bg-[#202124] border-2 border-[#202124] flex flex-col justify-between p-2 text-white">
            <span className="block h-1.5 w-full bg-[#E4002B] rounded-full" />
            <span className="font-display text-xs font-bold uppercase tracking-wider text-center">
              Sweet Tea
            </span>
            <span className="text-[10px] text-white/70 text-center">1/2 Gal</span>
          </div>
          <div className="w-16 h-24 rounded-t-lg rounded-b-xl bg-[#E4002B] flex flex-col justify-between p-2 text-white">
            <span className="block h-1.5 w-full bg-white/80 rounded-full" />
            <span className="font-display text-xs font-bold uppercase tracking-wider text-center">
              Citrus
            </span>
            <span className="text-[10px] text-white/80 text-center">Chilled</span>
          </div>
        </div>
      </div>
    );
  }

  if (imgError) {
    return (
      <div className="w-full h-full bg-[#F8F7F5] flex flex-col items-center justify-center p-6 text-center">
        <Utensils className="w-8 h-8 text-[#E4002B] mb-2" aria-hidden="true" />
        <span className="font-display text-lg font-bold uppercase text-[#202124]">
          {item.name}
        </span>
      </div>
    );
  }

  return (
    <img
      src={item.image}
      alt={item.name}
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
    />
  );
}

export function MenuCatalog({
  activeCategory,
  onSelectCategory,
  onCustomizeItem,
  onQuickAdd,
}: MenuCatalogProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory =
      activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch =
      normalizedQuery === '' ||
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery) ||
      item.categoryLabel.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });

  const handleQuickAddClick = (item: MenuItem) => {
    onQuickAdd(item);
    setJustAddedId(item.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === item.id ? null : curr));
    }, 1200);
  };

  const fillUpBox = MENU_ITEMS.find((i) => i.id === 'combo-7-fillup-box');

  return (
    <section id="menu-section" className="munchify-doodle-bg py-8 sm:py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Section Heading + Search + Category Tabs */}
        <div className="bg-white/95 backdrop-blur-[2px] rounded-2xl p-4 sm:p-6 lg:p-8 border border-[#E6E3DD] shadow-sm">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-5 sm:pb-6 border-b border-[#E6E3DD]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#E4002B] mb-1.5">
                Freshly Prepared to Order
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase tracking-tight text-[#202124]">
                Browse Munchify Menu
              </h2>
            </div>

            <div className="relative w-full md:w-72 lg:w-80">
              <Search
                className="w-4 h-4 text-[#6B6D72] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search buckets, sandwiches, sides..."
                aria-label="Search menu items"
                className="w-full pl-10 pr-9 py-2.5 text-sm bg-[#F8F7F5] border border-[#E6E3DD] rounded-lg text-[#202124] placeholder:text-[#6B6D72] focus:outline-none focus:border-[#202124]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#6B6D72] hover:text-[#202124] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex items-center gap-2 overflow-x-auto pt-4 sm:pt-5 pb-1"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => onSelectCategory(category.id)}
                  className={`btn-animate px-3.5 sm:px-4 py-2 min-h-[40px] text-xs sm:text-sm font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#202124] text-white shadow-sm'
                      : 'bg-[#F8F7F5] text-[#202124] hover:bg-[#ECE9E2]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-16 text-center bg-[#F8F7F5] rounded-xl mt-8 border border-[#E6E3DD]">
            <p className="font-display text-2xl font-bold uppercase text-[#202124] mb-2">
              No Menu Items Match &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="text-sm text-[#5F6368] mb-5">
              Try searching for buckets, tenders, biscuits, or switch back to the full menu.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onSelectCategory('all');
              }}
              className="px-5 py-2.5 rounded-full bg-[#E4002B] text-white text-sm font-bold hover:bg-[#C20024] transition-colors cursor-pointer"
            >
              View Full Menu
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 mt-6 sm:mt-8">
            {filteredItems.map((item) => {
              const isAdded = justAddedId === item.id;
              return (
                <article
                  key={item.id}
                  className="group flex flex-col bg-white border border-[#E6E3DD] rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  {/* 4:3 Studio Image Container */}
                  <button
                    type="button"
                    onClick={() => onCustomizeItem(item)}
                    className="relative aspect-[4/3] w-full bg-[#F8F7F5] overflow-hidden text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E4002B]"
                  >
                    <MenuCardVisual item={item} />
                  </button>

                  {/* Card Content */}
                  <div className="flex flex-col flex-1 p-4 sm:p-5">
                    {/* Clean unboxed metadata row */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#5F6368] mb-1.5">
                      <span className="font-semibold uppercase tracking-wider text-[#202124]">
                        {item.categoryLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.calories}</span>
                      {item.tag && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#E4002B]">
                            {item.tag}
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="text-lg font-bold text-[#202124] leading-snug mb-1.5">
                      <button
                        type="button"
                        onClick={() => onCustomizeItem(item)}
                        className="text-left hover:text-[#E4002B] transition-colors cursor-pointer"
                      >
                        {item.name}
                      </button>
                    </h3>

                    <p className="text-sm text-[#5F6368] leading-relaxed line-clamp-2 mb-5">
                      {item.description}
                    </p>

                    <div className="mt-auto pt-4 border-t border-[#E6E3DD] flex flex-wrap items-center justify-between gap-2.5">
                      <span className="text-base sm:text-lg font-bold text-[#202124] tabular-nums whitespace-nowrap">
                        {formatKES(item.price)}
                      </span>

                      <div className="flex items-center gap-2 ml-auto">
                        <button
                          type="button"
                          onClick={() => onCustomizeItem(item)}
                          aria-label={`Customize ${item.name}`}
                          className="btn-animate inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#E6E3DD] text-xs font-semibold text-[#202124] hover:bg-[#F8F7F5] whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Customize</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleQuickAddClick(item)}
                          className={`group/add btn-animate btn-sheen inline-flex items-center gap-1 px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                            isAdded
                              ? 'bg-[#202124] text-white scale-105'
                              : 'bg-[#E4002B] hover:bg-[#C20024] hover:shadow-sm text-white'
                          }`}
                        >
                          {isAdded ? (
                            <span>Added</span>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5 transition-transform duration-200 group-hover/add:rotate-90" aria-hidden="true" />
                              <span>Add</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Featured Editorial Promo Banner: KES 950 Fill-Up Box */}
        {fillUpBox && (
          <div className="mt-10 sm:mt-16 rounded-2xl overflow-hidden bg-[#202124] text-white grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#FF4D6A] mb-2">
                Featured Box Deal · Limited Time
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase tracking-tight text-white [text-wrap:balance] mb-3">
                The KES 950 Munchify Fill-Up Box Is Back.
              </h2>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-lg mb-6">
                Get three crispy tenders, creamy mashed potatoes with gravy, seasoned secret-recipe fries, a warm buttermilk biscuit, and a fountain drink for one flat price.
              </p>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => onCustomizeItem(fillUpBox)}
                  className="btn-animate btn-sheen w-full sm:w-auto px-6 py-3 rounded-full bg-[#E4002B] hover:bg-[#C20024] hover:shadow-md text-white text-sm font-bold uppercase tracking-wide text-center whitespace-normal sm:whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Customize KES 950 Box
                </button>
                <span className="text-xs text-white/65 tabular-nums">
                  1,080 cal · Available for Pickup &amp; Delivery
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 relative min-h-[240px] lg:min-h-[340px]">
              <img
                src={IMAGES.promoBox}
                alt="Munchify KES 950 Fill-Up Box meal spread with tenders, mac and cheese, fries, sandwich, and iced cola"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover lg:absolute lg:inset-0"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
