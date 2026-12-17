import { useState } from 'react';
import { Check, MapPin, Search, X } from 'lucide-react';
import { STORE_LOCATIONS, StoreLocation } from '../data/menuData';
import { FulfillmentMode } from '../types/cart';

interface StoreLocatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  fulfillment: FulfillmentMode;
  onChangeFulfillment: (mode: FulfillmentMode) => void;
  selectedStore: StoreLocation;
  onSelectStore: (store: StoreLocation) => void;
  deliveryAddress: string;
  onSaveDeliveryAddress: (addr: string) => void;
}

export function StoreLocatorModal({
  isOpen,
  onClose,
  fulfillment,
  onChangeFulfillment,
  selectedStore,
  onSelectStore,
  deliveryAddress,
  onSaveDeliveryAddress,
}: StoreLocatorModalProps) {
  const [query, setQuery] = useState('');
  const [addressDraft, setAddressDraft] = useState(deliveryAddress);

  if (!isOpen) return null;

  const filteredStores = STORE_LOCATIONS.filter(
    (s) =>
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.address.toLowerCase().includes(query.toLowerCase()) ||
      s.cityStateZip.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-black/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="locator-title"
    >
      <div className="bg-white rounded-2xl max-w-xl w-full max-h-[90dvh] flex flex-col overflow-hidden shadow-2xl">
        <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[#E6E3DD] flex items-center justify-between gap-2">
          <h2
            id="locator-title"
            className="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-[#202124]"
          >
            Find a Munchify Kitchen
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close store locator"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#202124] hover:bg-[#F8F7F5] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-4 sm:space-y-5 overflow-y-auto">
          <div className="flex items-center gap-1 p-1 bg-[#F8F7F5] border border-[#E6E3DD] rounded-lg">
            <button
              type="button"
              onClick={() => onChangeFulfillment('pickup')}
              className={`flex-1 py-2 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                fulfillment === 'pickup'
                  ? 'bg-[#202124] text-white'
                  : 'text-[#5F6368] hover:text-[#202124]'
              }`}
            >
              Pickup &amp; Drive-Thru
            </button>
            <button
              type="button"
              onClick={() => onChangeFulfillment('delivery')}
              className={`flex-1 py-2 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                fulfillment === 'delivery'
                  ? 'bg-[#202124] text-white'
                  : 'text-[#5F6368] hover:text-[#202124]'
              }`}
            >
              Home Delivery
            </button>
          </div>

          {fulfillment === 'delivery' && (
            <div className="p-4 rounded-xl bg-[#F8F7F5] border border-[#E6E3DD] space-y-2.5">
              <label
                htmlFor="locator-delivery-address"
                className="block text-xs font-bold uppercase tracking-wider text-[#202124]"
              >
                Delivery Address
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  id="locator-delivery-address"
                  type="text"
                  value={addressDraft}
                  onChange={(e) => setAddressDraft(e.target.value)}
                  placeholder="Enter street address & apt number..."
                  className="flex-1 px-3.5 py-2 text-sm bg-white border border-[#E6E3DD] rounded-lg text-[#202124]"
                />
                <button
                  type="button"
                  onClick={() => {
                    onSaveDeliveryAddress(addressDraft.trim());
                    onClose();
                  }}
                  className="px-4 py-2.5 sm:py-2 rounded-lg bg-[#E4002B] hover:bg-[#C20024] text-white text-xs font-bold whitespace-nowrap cursor-pointer"
                >
                  Save Address
                </button>
              </div>
            </div>
          )}

          <div className="relative">
            <Search
              className="w-4 h-4 text-[#5F6368] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by estate, road, or mall in Nairobi..."
              aria-label="Filter restaurant locations"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#F8F7F5] border border-[#E6E3DD] rounded-lg text-[#202124]"
            />
          </div>

          <div className="space-y-3">
            {filteredStores.map((store) => {
              const isSelected = selectedStore.id === store.id;
              return (
                <div
                  key={store.id}
                  className={`p-4 rounded-xl border transition-colors ${
                    isSelected
                      ? 'border-[#E4002B] bg-[#FFF5F7]'
                      : 'border-[#E6E3DD] bg-white'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <MapPin
                          className="w-4 h-4 text-[#E4002B] shrink-0"
                          aria-hidden="true"
                        />
                        <h3 className="text-sm font-bold text-[#202124]">
                          {store.name}
                        </h3>
                      </div>
                      <p className="text-xs text-[#5F6368] mt-1 pl-6">
                        {store.address} · {store.cityStateZip}
                      </p>
                      <p className="text-xs text-[#5F6368] mt-1 pl-6 tabular-nums">
                        {store.distance} away · {store.hours}
                        {store.driveThru ? ' · Drive-Thru Open' : ''}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onSelectStore(store);
                        onClose();
                      }}
                      className={`self-start sm:self-auto ml-6 sm:ml-0 px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                        isSelected
                          ? 'bg-[#202124] text-white'
                          : 'bg-[#E4002B] hover:bg-[#C20024] text-white'
                      }`}
                    >
                      {isSelected ? (
                        <span className="inline-flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" /> Selected
                        </span>
                      ) : (
                        'Order Here'
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
