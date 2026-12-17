import { FormEvent, useState } from 'react';
import { Check, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { CategoryId } from '../data/menuData';

interface FooterProps {
  onSelectCategory: (category: CategoryId) => void;
  onOpenDeals: () => void;
  onOpenLocations: () => void;
  onOpenRewards: () => void;
  onOpenTracker: () => void;
}

export function Footer({
  onSelectCategory,
  onOpenDeals,
  onOpenLocations,
  onOpenRewards,
  onOpenTracker,
}: FooterProps) {
  const [contactOpen, setContactOpen] = useState(false);
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [inquirySent, setInquirySent] = useState(false);

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!inquiryEmail.trim() || !inquiryMessage.trim()) return;
    setInquirySent(true);
    setInquiryEmail('');
    setInquiryMessage('');
  };

  return (
    <footer className="bg-[#202124] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-8 pb-10 sm:pb-12 border-b border-white/10">
          {/* Column 1: About Us (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-11 w-11 sm:h-12 sm:w-12 rounded-full bg-[#FBF6EE] overflow-hidden shrink-0">
                <img
                  src="/assets/aistudio/Playful_Chef_Mascot_Illustration___Character_Design_3dc516f4.jpg"
                  alt="Munchify chef mascot logo"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center scale-[1.55]"
                />
              </span>
              <span className="font-cursive text-[34px] font-bold tracking-normal text-white leading-none">
                Munchify
              </span>
            </div>

            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#FF4D6A]">
              About Munchify Kitchens
            </h3>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              Founded on hand-breaded crunch and warm hospitality, Munchify kitchens prepare every family bucket, toasted brioche sandwich, and flaky buttermilk biscuit fresh to order daily using our signature 11-herb and spice blend.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold text-white/85">
              <button
                type="button"
                onClick={onOpenDeals}
                className="hover:text-[#FF4D6A] underline underline-offset-4 transition-colors cursor-pointer"
              >
                Active Deals
              </button>
              <span className="text-white/30" aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onOpenRewards}
                className="hover:text-[#FF4D6A] underline underline-offset-4 transition-colors cursor-pointer"
              >
                Munchify Rewards
              </button>
              <span className="text-white/30" aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onOpenTracker}
                className="hover:text-[#FF4D6A] underline underline-offset-4 transition-colors cursor-pointer"
              >
                Track Live Order
              </button>
            </div>
          </div>

          {/* Column 2: Menu & Ordering (2 cols) */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white mb-4">
              Explore Menu
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('buckets')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Family Buckets
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('sandwiches')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Crispy Sandwiches
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('tenders')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Hand-Breaded Tenders
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('combos')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Boxes &amp; Combos
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('sides')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Sides &amp; Biscuits
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Flagship Location & Hours (3 cols) */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white">
              Locations &amp; Hours
            </h3>

            <div className="space-y-2.5 text-sm text-white/75">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FF4D6A] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">Munchify Flagship Kitchen</p>
                  <p>Karuna Road, Westlands</p>
                  <p>Nairobi, Kenya</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#FF4D6A] mt-0.5 shrink-0" aria-hidden="true" />
                <div className="tabular-nums">
                  <p>Mon–Thu: 10:00 AM – 11:00 PM</p>
                  <p>Fri–Sun: 10:00 AM – 12:00 AM</p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenLocations}
              className="btn-animate inline-flex items-center px-4 py-2 rounded-full border border-white/25 hover:border-white text-xs font-bold uppercase tracking-wider text-white transition-colors cursor-pointer"
            >
              View All Locations
            </button>
          </div>

          {/* Column 4: Contacts & Guest Care (3 cols) */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white">
              Contact Us
            </h3>

            <div className="space-y-2.5 text-sm text-white/75">
              <a
                href="tel:+254711555019"
                className="flex items-center gap-2.5 hover:text-white transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#FF4D6A] shrink-0" aria-hidden="true" />
                <span>+254 711 555 019 · Guest Care</span>
              </a>

              <a
                href="mailto:muchifycare@gmail.com"
                className="flex items-center gap-2.5 hover:text-white transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#FF4D6A] shrink-0" aria-hidden="true" />
                <span>muchifycare@gmail.com</span>
              </a>
            </div>

            {!contactOpen ? (
              <button
                type="button"
                onClick={() => {
                  setContactOpen(true);
                  setInquirySent(false);
                }}
                className="btn-animate btn-sheen inline-flex items-center px-4 py-2 rounded-full bg-[#E4002B] hover:bg-[#C20024] text-xs font-bold uppercase tracking-wider text-white cursor-pointer"
              >
                Message Guest Care
              </button>
            ) : inquirySent ? (
              <div className="p-3 rounded-xl bg-white/10 border border-white/15 text-xs text-white space-y-2">
                <p className="inline-flex items-center gap-1.5 font-semibold text-[#52B788]">
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Message received by Munchify Guest Care.</span>
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setInquirySent(false);
                    setContactOpen(false);
                  }}
                  className="block text-white/75 hover:text-white underline cursor-pointer"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-2 pt-1">
                <input
                  type="email"
                  required
                  value={inquiryEmail}
                  onChange={(e) => setInquiryEmail(e.target.value)}
                  placeholder="Your email"
                  aria-label="Your email for guest care inquiry"
                  className="w-full px-3 py-2 text-xs rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-white"
                />
                <input
                  type="text"
                  required
                  value={inquiryMessage}
                  onChange={(e) => setInquiryMessage(e.target.value)}
                  placeholder="Catering or order question..."
                  aria-label="Your message"
                  className="w-full px-3 py-2 text-xs rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-white"
                />
                <div className="flex items-center gap-2">
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded-full bg-[#E4002B] hover:bg-[#C20024] text-xs font-bold text-white cursor-pointer"
                  >
                    Send
                  </button>
                  <button
                    type="button"
                    onClick={() => setContactOpen(false)}
                    className="px-3 py-1.5 text-xs text-white/70 hover:text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Legal & Nutrition Strip */}
        <div className="pt-6 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-white/60">
          <p>
            &copy; {new Date().getFullYear()} Munchify Kitchens LLC. All rights reserved.
          </p>
          <p>
            2,000 calories a day is used for general nutrition advice; allergen guides available at every kitchen.
          </p>
        </div>
      </div>
    </footer>
  );
}
