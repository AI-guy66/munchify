import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroSlide {
  id: string;
  tabLabel: string;
  eyebrow: string;
  headline: string;
  description: string;
  ctaLabel: string;
  targetItemId: string;
  image: string;
  alt: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'christmas-feast',
    tabLabel: 'Holiday Offer',
    eyebrow: 'Christmas Feast Offer · Save KES 500 With Code CRUNCH5',
    headline: 'Holiday Crunch Made to Share.',
    description:
      'Gather around a festive table with our 12pc Signature Chicken Bucket, warm buttermilk biscuits, and rich savory gravy.',
    ctaLabel: 'Order 12pc Holiday Bucket · KES 3,850',
    targetItemId: 'bucket-12pc-only',
    image: '/src/assets/images/hero_slide_christmas_feast_1797496113745.jpg',
    alt: 'Festive Christmas dinner table lit with warm fairy lights and pine garland centered around a Munchify fried chicken bucket, biscuits, and fries',
  },
  {
    id: 'family-gathering',
    tabLabel: 'Family Table',
    eyebrow: 'Family Get-Together · Feeds 4–6',
    headline: 'Bring Everyone Around the Bucket.',
    description:
      'Pass the 8pc Family Bucket Meal with two large homestyle sides and four flaky honey-brushed buttermilk biscuits.',
    ctaLabel: 'Order 8pc Family Bucket · KES 3,250',
    targetItemId: 'bucket-8pc-feast',
    image: '/src/assets/images/hero_slide_family_gathering_1797496114443.jpg',
    alt: 'Multi-generational family laughing and sharing crispy Munchify fried chicken, mashed potatoes, and biscuits around a sunlit wooden dining table',
  },
  {
    id: 'student-vibes',
    tabLabel: 'Student Vibes',
    eyebrow: 'Campus Favorite · KES 950 Fill-Up Box',
    headline: 'Big Crunch Between Classes.',
    description:
      'Fuel study breaks and quad hangouts with hand-breaded tenders, toasted brioche sandwiches, seasoned fries, and iced drinks.',
    ctaLabel: 'Grab the KES 950 Fill-Up Box',
    targetItemId: 'combo-7-fillup-box',
    image: '/src/assets/images/hero_slide_students_hangout_1797496115153.jpg',
    alt: 'Group of college students smiling and eating crispy chicken sandwiches, tenders, and fries at an outdoor campus table',
  },
  {
    id: 'picnic-vibes',
    tabLabel: 'Picnic Vibes',
    eyebrow: 'Outdoor Picnic · Ready in 12 Min',
    headline: 'Pack the Blanket. Bring the Crunch.',
    description:
      'Pick up an 8pc Crispy Tenders Share Pack or Family Bucket on your way to the park for golden-hour picnic enjoyment.',
    ctaLabel: 'Order Tenders Share Pack · KES 1,950',
    targetItemId: 'tenders-8pc-share',
    image: '/src/assets/images/hero_slide_picnic_vibes_1797496115077.jpg',
    alt: 'Friends relaxing on a woven park picnic blanket at golden hour enjoying a Munchify fried chicken bucket, biscuits, and iced tea',
  },
];

interface HeroSectionProps {
  onOrderItemById: (itemId: string) => void;
  onExploreMenu: () => void;
}

export function HeroSection({
  onOrderItemById,
  onExploreMenu,
}: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3000);

    return () => window.clearInterval(timer);
  }, [activeIndex]);

  const currentSlide = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Munchify featured moments"
      className="relative bg-[#141416] text-white overflow-hidden min-h-[460px] sm:min-h-[540px] lg:min-h-[600px] flex flex-col justify-between"
    >
      {/* Full-bleed Sliding Background Track */}
      <div
        className="absolute inset-0 flex transition-transform duration-700 ease-out will-change-transform"
        style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
      >
        {HERO_SLIDES.map((slide) => (
          <div key={slide.id} className="relative w-full h-full shrink-0">
            <img
              src={slide.image}
              alt={slide.alt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </div>
        ))}
      </div>

      {/* Measured Contrast Scrim for WCAG AA Legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/55 to-black/35 sm:bg-gradient-to-r sm:from-black/85 sm:via-black/60 sm:to-black/25 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Foreground Copy & Primary CTA */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-8 lg:px-12 pt-10 pb-6 sm:pt-16 sm:pb-10 lg:pt-20 lg:pb-12 flex-1 flex items-center">
        <div className="max-w-xl w-full">
          <p className="text-[11px] sm:text-xs font-bold tracking-[0.14em] uppercase text-[#FF4D6A] mb-2.5 sm:mb-3">
            {currentSlide.eyebrow}
          </p>

          <h1 className="font-cursive text-[clamp(2.25rem,8vw,4.75rem)] leading-[1.08] font-bold tracking-normal text-white [text-wrap:balance] mb-3 sm:mb-4">
            {currentSlide.headline}
          </h1>

          <p className="font-cursive text-xl sm:text-2xl lg:text-[28px] text-white/95 leading-snug max-w-lg mb-6 sm:mb-8">
            {currentSlide.description}
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => onOrderItemById(currentSlide.targetItemId)}
              className="group btn-animate btn-sheen inline-flex items-center justify-center gap-2.5 px-5 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#E4002B] hover:bg-[#C20024] hover:shadow-lg text-white text-xs sm:text-sm font-bold tracking-wide uppercase text-center whitespace-normal sm:whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-black focus-visible:ring-[#E4002B]"
            >
              <span>{currentSlide.ctaLabel}</span>
              <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onExploreMenu}
              className="btn-animate inline-flex items-center justify-center px-5 py-3 sm:py-3.5 rounded-full border border-white/40 bg-black/25 hover:bg-black/50 hover:border-white text-white text-xs sm:text-sm font-semibold text-center whitespace-nowrap shrink-0 cursor-pointer"
            >
              Browse Full Menu
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Slide Switcher & Arrow Controls */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-8 lg:px-12 pb-5 sm:pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div
          role="tablist"
          aria-label="Choose hero scene"
          className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 w-full sm:w-auto"
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`btn-animate px-3 sm:px-3.5 py-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider rounded-md whitespace-nowrap text-center shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-white text-[#202124] shadow-sm'
                    : 'bg-black/45 text-white/80 hover:text-white hover:bg-black/65 border border-white/15'
                }`}
              >
                {slide.tabLabel}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-end gap-2 shrink-0">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous slide"
            className="group btn-animate w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 border border-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 transition-transform duration-200 group-hover:-translate-x-0.5" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next slide"
            className="group btn-animate w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 border border-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
