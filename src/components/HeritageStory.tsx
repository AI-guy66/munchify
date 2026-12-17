import { IMAGES } from '../data/menuData';

interface HeritageStoryProps {
  onOpenRewards: () => void;
  onOpenLocations: () => void;
}

export function HeritageStory({
  onOpenRewards,
  onOpenLocations,
}: HeritageStoryProps) {
  return (
    <section className="munchify-doodle-bg border-t border-[#E6E3DD] py-10 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-6 space-y-5 bg-white/95 backdrop-blur-[2px] rounded-2xl p-5 sm:p-8 lg:p-10 border border-[#E6E3DD] shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E4002B]">
            Our Kitchen Craft
          </p>
          <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-[#202124] [text-wrap:balance]">
            11 Secret Herbs &amp; Spices. Hand-Breaded Every Hour.
          </h2>
          <p className="text-sm sm:text-base text-[#5F6368] leading-relaxed max-w-xl">
            Every Munchify bucket starts with fresh, whole-muscle chicken double-dredged by hand in seasoned flour and pressure-fried to seal in juicy tenderness beneath a shatteringly crisp golden crust.
          </p>

          <div className="grid grid-cols-3 gap-3 sm:gap-6 pt-4 border-t border-[#E6E3DD]">
            <div>
              <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#202124] tabular-nums">
                11
              </p>
              <p className="text-[11px] sm:text-xs text-[#5F6368] mt-0.5 leading-snug">
                Signature herbs &amp; spices
              </p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#202124] tabular-nums">
                100%
              </p>
              <p className="text-[11px] sm:text-xs text-[#5F6368] mt-0.5 leading-snug">
                Hand-breaded in kitchen
              </p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#202124] tabular-nums">
                60 min
              </p>
              <p className="text-[11px] sm:text-xs text-[#5F6368] mt-0.5 leading-snug">
                Fresh biscuit bake cycle
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onOpenRewards}
              className="btn-animate btn-sheen px-6 py-3 rounded-full bg-[#202124] hover:bg-black hover:shadow-md text-white text-xs font-bold uppercase tracking-wide text-center cursor-pointer"
            >
              Join Munchify Rewards
            </button>
            <button
              type="button"
              onClick={onOpenLocations}
              className="btn-animate px-6 py-3 rounded-full border border-[#202124] text-[#202124] hover:bg-white text-xs font-bold uppercase tracking-wide text-center cursor-pointer"
            >
              Find Nearest Kitchen
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#E6E3DD] bg-white">
            <img
              src={IMAGES.sides}
              alt="Freshly baked flaky buttermilk biscuits, mashed potatoes with gravy, and seasoned fries"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
