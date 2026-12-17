import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { CategoryId, formatKES } from '../data/menuData';

interface HeaderProps {
  cartCount: number;
  cartSubtotal: number;
  onOpenBag: () => void;
  onNavigateMenu: (category?: CategoryId) => void;
  onOpenDeals: () => void;
  onOpenLocations: () => void;
  onOpenRewards: () => void;
}

export function Header({
  cartCount,
  cartSubtotal,
  onOpenBag,
  onNavigateMenu,
  onOpenDeals,
  onOpenLocations,
  onOpenRewards,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (action: () => void) => {
    setMobileOpen(false);
    action();
  };

  return (
    <header className="sticky top-0 z-40 munchify-doodle-bg border-b border-black/10">
      <div className="bg-white/20 backdrop-blur-[1px]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-1.5 sm:gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#202124] rounded"
          >
            <span className="inline-flex h-9 w-9 sm:h-12 sm:w-12 rounded-full bg-[#FBF6EE] border border-black/10 shadow-xs overflow-hidden shrink-0">
              <img
                src="/assets/aistudio/Playful_Chef_Mascot_Illustration___Character_Design_3dc516f4.jpg"
                alt="Munchify chef mascot logo"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center scale-[1.55]"
              />
            </span>
            <span className="font-cursive text-[26px] sm:text-[34px] lg:text-[36px] font-bold tracking-normal text-[#202124] leading-none drop-shadow-[0_1px_0_rgba(255,255,255,0.45)]">
              Munchify
            </span>
          </a>

          {/* Zone 2: 5 concise single-line text nav links (visible on laptops & desktops) */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-base xl:text-[17px] font-bold text-[#202124]">
            <button
              type="button"
              onClick={() => handleLinkClick(() => onNavigateMenu('all'))}
              className="relative whitespace-nowrap shrink-0 py-1 hover:text-black transition-colors cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-0.5 after:bg-[#202124] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200"
            >
              Menu
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(onOpenDeals)}
              className="relative whitespace-nowrap shrink-0 py-1 hover:text-black transition-colors cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-0.5 after:bg-[#202124] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200"
            >
              Deals
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(() => onNavigateMenu('buckets'))}
              className="relative whitespace-nowrap shrink-0 py-1 hover:text-black transition-colors cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-0.5 after:bg-[#202124] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200"
            >
              Buckets
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(onOpenLocations)}
              className="relative whitespace-nowrap shrink-0 py-1 hover:text-black transition-colors cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-0.5 after:bg-[#202124] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200"
            >
              Find a Munchify
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(onOpenRewards)}
              className="relative whitespace-nowrap shrink-0 py-1 hover:text-black transition-colors cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-0.5 after:bg-[#202124] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200"
            >
              Rewards
            </button>
          </nav>

          {/* Zone 3: 1 primary action + mobile/tablet menu button */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenBag}
              className="group btn-animate btn-sheen inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#E4002B] hover:bg-[#C20024] border border-white/80 shadow-sm hover:shadow-md text-white text-xs sm:text-[15px] lg:text-base font-bold whitespace-nowrap max-w-[172px] sm:max-w-none shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#202124]"
            >
              <ShoppingBag className="w-4 h-4 sm:w-[18px] sm:h-[18px] shrink-0 transition-transform duration-200 group-hover:-rotate-6" aria-hidden="true" />
              {cartCount > 0 ? (
                <span className="tabular-nums truncate">
                  Bag ({cartCount}) · {formatKES(cartSubtotal)}
                </span>
              ) : (
                <span>Start Order</span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/85 border border-black/15 text-[#202124] hover:bg-white cursor-pointer shrink-0"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet slide-down nav */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-black/10 bg-white/95 backdrop-blur-sm px-4 py-3 space-y-1 shadow-lg"
        >
          <button
            type="button"
            onClick={() => handleLinkClick(() => onNavigateMenu('all'))}
            className="flex items-center w-full text-left px-3 py-2.5 min-h-[44px] text-base font-semibold text-[#202124] hover:bg-[#F8F7F5] rounded-lg cursor-pointer"
          >
            Full Menu
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(onOpenDeals)}
            className="flex items-center w-full text-left px-3 py-2.5 min-h-[44px] text-base font-semibold text-[#202124] hover:bg-[#F8F7F5] rounded-lg cursor-pointer"
          >
            Deals &amp; Offers
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(() => onNavigateMenu('buckets'))}
            className="flex items-center w-full text-left px-3 py-2.5 min-h-[44px] text-base font-semibold text-[#202124] hover:bg-[#F8F7F5] rounded-lg cursor-pointer"
          >
            Buckets
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(onOpenLocations)}
            className="flex items-center w-full text-left px-3 py-2.5 min-h-[44px] text-base font-semibold text-[#202124] hover:bg-[#F8F7F5] rounded-lg cursor-pointer"
          >
            Find a Munchify
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(onOpenRewards)}
            className="flex items-center w-full text-left px-3 py-2.5 min-h-[44px] text-base font-semibold text-[#202124] hover:bg-[#F8F7F5] rounded-lg cursor-pointer"
          >
            Munchify Rewards
          </button>
        </nav>
      )}
    </header>
  );
}
