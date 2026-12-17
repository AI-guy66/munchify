import { MapPin, Clock, Navigation } from 'lucide-react';
import { StoreLocation } from '../data/menuData';
import { FulfillmentMode } from '../types/cart';

interface LocationBarProps {
  fulfillment: FulfillmentMode;
  onChangeFulfillment: (mode: FulfillmentMode) => void;
  selectedStore: StoreLocation;
  deliveryAddress: string;
  onOpenLocator: () => void;
  activeOrderNumber?: string;
  onOpenTracker: () => void;
}

export function LocationBar({
  fulfillment,
  onChangeFulfillment,
  selectedStore,
  deliveryAddress,
  onOpenLocator,
  activeOrderNumber,
  onOpenTracker,
}: LocationBarProps) {
  return (
    <div className="bg-[#202124] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 flex flex-col md:flex-row md:items-center md:justify-between gap-2.5 md:gap-4">
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 text-sm min-w-0">
          <div
            role="group"
            aria-label="Order fulfillment mode"
            className="inline-flex items-center p-0.5 bg-white/10 rounded-md shrink-0"
          >
            <button
              type="button"
              onClick={() => onChangeFulfillment('pickup')}
              className={`px-3 py-1.5 sm:py-1 text-xs font-bold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                fulfillment === 'pickup'
                  ? 'bg-white text-[#202124]'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              Pickup
            </button>
            <button
              type="button"
              onClick={() => onChangeFulfillment('delivery')}
              className={`px-3 py-1.5 sm:py-1 text-xs font-bold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                fulfillment === 'delivery'
                  ? 'bg-white text-[#202124]'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              Delivery
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenLocator}
            className="inline-flex items-center gap-1.5 text-left text-xs sm:text-sm text-white/90 hover:text-white transition-colors cursor-pointer min-w-0 max-w-full flex-1 sm:flex-initial"
          >
            <MapPin className="w-4 h-4 text-[#E4002B] shrink-0" aria-hidden="true" />
            {fulfillment === 'pickup' ? (
              <span className="truncate block min-w-0 max-w-full sm:max-w-md">
                <strong className="font-semibold text-white">{selectedStore.name}</strong>
                <span className="text-white/60 mx-1.5" aria-hidden="true">·</span>
                <span className="text-white/75">{selectedStore.address}</span>
              </span>
            ) : (
              <span className="truncate block min-w-0 max-w-full sm:max-w-md">
                <strong className="font-semibold text-white">Delivering to:</strong>{' '}
                <span className="text-white/85">
                  {deliveryAddress || 'Enter delivery address'}
                </span>
              </span>
            )}
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between md:justify-end gap-3 sm:gap-4 text-xs text-white/80 shrink-0">
          <span className="inline-flex items-center gap-1.5 tabular-nums whitespace-nowrap">
            <Clock className="w-3.5 h-3.5 text-white/60 shrink-0" aria-hidden="true" />
            Ready in {fulfillment === 'pickup' ? selectedStore.prepTime : '25–35 min'}
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenLocator}
              className="font-bold text-white underline underline-offset-4 hover:text-[#E4002B] transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer"
            >
              Change
            </button>
            <span className="text-white/25" aria-hidden="true">|</span>
            <button
              type="button"
              onClick={onOpenTracker}
              className="inline-flex items-center gap-1.5 font-bold text-[#FF4D6A] hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer"
            >
              <Navigation className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{activeOrderNumber ? `Track #${activeOrderNumber}` : 'Track Order'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
