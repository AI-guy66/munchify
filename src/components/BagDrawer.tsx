import { FormEvent, useState } from 'react';
import {
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import {
  DEALS,
  DealOffer,
  DELIVERY_FEE_KES,
  formatKES,
  StoreLocation,
} from '../data/menuData';
import { CartItem, FulfillmentMode, OrderRecord } from '../types/cart';

interface BagDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  fulfillment: FulfillmentMode;
  onChangeFulfillment: (mode: FulfillmentMode) => void;
  selectedStore: StoreLocation;
  deliveryAddress: string;
  onChangeDeliveryAddress: (addr: string) => void;
  appliedPromoCode: string | null;
  onApplyPromoCode: (code: string | null) => void;
  onUpdateQuantity: (cartId: string, delta: number) => void;
  onRemoveItem: (cartId: string) => void;
  onCompleteOrder: (order: OrderRecord) => void;
  onTrackOrder: (order: OrderRecord) => void;
}

export function BagDrawer({
  isOpen,
  onClose,
  items,
  fulfillment,
  onChangeFulfillment,
  selectedStore,
  deliveryAddress,
  onChangeDeliveryAddress,
  appliedPromoCode,
  onApplyPromoCode,
  onUpdateQuantity,
  onRemoveItem,
  onCompleteOrder,
  onTrackOrder,
}: BagDrawerProps) {
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');
  const [view, setView] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<
    'card-pickup' | 'cod' | 'apple-pay'
  >('card-pickup');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);
  const [formError, setFormError] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const matchedDeal: DealOffer | undefined = appliedPromoCode
    ? DEALS.find((d) => d.code.toUpperCase() === appliedPromoCode.toUpperCase())
    : undefined;

  let discount = 0;
  if (matchedDeal && subtotal >= matchedDeal.minSubtotal) {
    if (matchedDeal.discountType === 'fixed') {
      discount = Math.min(subtotal, matchedDeal.value);
    } else if (matchedDeal.discountType === 'percent') {
      discount = (subtotal * matchedDeal.value) / 100;
    }
  }

  const discountedSubtotal = Math.max(0, subtotal - discount);
  const deliveryFee =
    fulfillment === 'delivery' && subtotal > 0 ? DELIVERY_FEE_KES : 0;
  const tax = Math.round(discountedSubtotal * 0.16);
  const total = discountedSubtotal + deliveryFee + tax;

  const handleApplyPromo = (e: FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    const found = DEALS.find((d) => d.code === code);
    if (!found) {
      setPromoError('Invalid promo code. Try CRUNCH5 or MUNCH15.');
      return;
    }
    if (subtotal < found.minSubtotal) {
      setPromoError(
        `Add ${formatKES(found.minSubtotal - subtotal)} more to unlock ${found.code}.`
      );
      return;
    }
    setPromoError('');
    onApplyPromoCode(found.code);
    setPromoInput('');
  };

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setFormError('Please enter your name for the kitchen ticket.');
      return;
    }
    if (!customerPhone.trim()) {
      setFormError('Please enter a phone number for order updates.');
      return;
    }
    if (fulfillment === 'delivery' && !deliveryAddress.trim()) {
      setFormError('Please enter your street delivery address.');
      return;
    }

    setFormError('');
    const orderNum = `MF-${Math.floor(1000 + Math.random() * 9000)}`;
    const pointsEarned = Math.max(1, Math.round(discountedSubtotal / 10));
    const newOrder: OrderRecord = {
      orderNumber: orderNum,
      createdAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
      createdTimestamp: Date.now(),
      fulfillment,
      storeName: selectedStore.name,
      storeAddress: `${selectedStore.address}, ${selectedStore.cityStateZip}`,
      deliveryAddress: fulfillment === 'delivery' ? deliveryAddress.trim() : undefined,
      customerName: customerName.trim(),
      items: [...items],
      subtotal,
      discount,
      tax,
      deliveryFee,
      total,
      pointsEarned,
    };

    setConfirmedOrder(newOrder);
    onCompleteOrder(newOrder);
    setView('confirmed');
  };

  const handleCloseDrawer = () => {
    if (view === 'confirmed') {
      setView('bag');
      setConfirmedOrder(null);
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Munchify Order Bag"
    >
      <div className="w-full sm:max-w-md bg-white h-[100dvh] flex flex-col shadow-2xl">
        {/* Drawer Header */}
        <div className="px-4 sm:px-6 py-4 border-b border-[#E6E3DD] flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 className="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-[#202124]">
              {view === 'bag' && 'Your Munchify Bag'}
              {view === 'checkout' && 'Checkout Details'}
              {view === 'confirmed' && 'Order Confirmed'}
            </h2>
            {view !== 'confirmed' && (
              <p className="text-xs text-[#5F6368] truncate">
                {fulfillment === 'pickup'
                  ? `Pickup · ${selectedStore.name}`
                  : `Delivery · ${deliveryAddress || 'Enter address at checkout'}`}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label="Close bag drawer"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#202124] hover:bg-[#F8F7F5] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Confirmed Order Receipt */}
        {view === 'confirmed' && confirmedOrder ? (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            <div className="p-5 rounded-xl bg-[#F8F7F5] border border-[#E6E3DD] text-center">
              <CheckCircle2
                className="w-10 h-10 text-[#E4002B] mx-auto mb-2"
                aria-hidden="true"
              />
              <p className="text-xs font-bold uppercase tracking-wider text-[#E4002B] mb-1">
                Ticket #{confirmedOrder.orderNumber} · Placed at {confirmedOrder.createdAt}
              </p>
              <h3 className="font-display text-2xl font-extrabold uppercase text-[#202124] mb-1">
                Firing Up Your Crunch, {confirmedOrder.customerName}!
              </h3>
              <p className="text-sm text-[#5F6368]">
                {confirmedOrder.fulfillment === 'pickup'
                  ? `Ready for pickup at ${confirmedOrder.storeName} in ${selectedStore.prepTime}.`
                  : `Delivering to ${confirmedOrder.deliveryAddress} in 25–35 min.`}
              </p>
              <p className="mt-3 text-xs font-bold text-[#202124] tabular-nums">
                +{confirmedOrder.pointsEarned} Munchify Rewards points added
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#5F6368]">
                Receipt Summary
              </h4>
              {confirmedOrder.items.map((item) => (
                <div
                  key={item.cartId}
                  className="flex justify-between text-sm py-2 border-b border-[#E6E3DD]"
                >
                  <div>
                    <p className="font-semibold text-[#202124]">
                      {item.quantity}x {item.name}
                    </p>
                    {(item.recipeStyle || item.isCombo) && (
                      <p className="text-xs text-[#5F6368]">
                        {[
                          item.recipeStyle,
                          item.isCombo ? `Combo (${item.comboSide})` : null,
                        ]
                          .filter(Boolean)
                          .join(' · ')}
                      </p>
                    )}
                  </div>
                  <span className="font-semibold text-[#202124] tabular-nums">
                    {formatKES(item.unitPrice * item.quantity)}
                  </span>
                </div>
              ))}

              <div className="pt-2 space-y-1.5 text-sm">
                <div className="flex justify-between text-[#5F6368]">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{formatKES(confirmedOrder.subtotal)}</span>
                </div>
                {confirmedOrder.discount > 0 && (
                  <div className="flex justify-between text-[#E4002B]">
                    <span>Promo Discount</span>
                    <span className="tabular-nums">-{formatKES(confirmedOrder.discount)}</span>
                  </div>
                )}
                {confirmedOrder.deliveryFee > 0 && (
                  <div className="flex justify-between text-[#5F6368]">
                    <span>Delivery Fee</span>
                    <span className="tabular-nums">{formatKES(confirmedOrder.deliveryFee)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#5F6368]">
                  <span>VAT (16%)</span>
                  <span className="tabular-nums">{formatKES(confirmedOrder.tax)}</span>
                </div>
                <div className="flex justify-between font-bold text-base text-[#202124] pt-2 border-t border-[#E6E3DD]">
                  <span>Total Paid</span>
                  <span className="tabular-nums">{formatKES(confirmedOrder.total)}</span>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  const orderToTrack = confirmedOrder;
                  setView('bag');
                  setConfirmedOrder(null);
                  onTrackOrder(orderToTrack);
                }}
                className="btn-animate btn-sheen w-full py-3.5 rounded-full bg-[#E4002B] hover:bg-[#C20024] text-white text-sm font-bold uppercase tracking-wide transition-colors cursor-pointer"
              >
                Track Live Order
              </button>
              <button
                type="button"
                onClick={handleCloseDrawer}
                className="w-full py-3 rounded-full bg-[#202124] hover:bg-black text-white text-sm font-bold uppercase tracking-wide transition-colors cursor-pointer"
              >
                Back to Munchify Menu
              </button>
            </div>
          </div>
        ) : items.length === 0 ? (
          /* Empty Bag State */
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-[#F8F7F5] border border-[#E6E3DD] flex items-center justify-center mb-4">
              <ShoppingBag className="w-7 h-7 text-[#E4002B]" aria-hidden="true" />
            </div>
            <h3 className="font-display text-2xl font-extrabold uppercase text-[#202124] mb-2">
              Your Bag Is Empty
            </h3>
            <p className="text-sm text-[#5F6368] max-w-xs mb-6">
              Start with a crispy 8pc Family Bucket, a toasted brioche sandwich, or our KES 950 Fill-Up Box.
            </p>
            <button
              type="button"
              onClick={handleCloseDrawer}
              className="px-7 py-3 rounded-full bg-[#E4002B] hover:bg-[#C20024] text-white text-sm font-bold uppercase tracking-wide transition-colors cursor-pointer"
            >
              Explore Menu
            </button>
          </div>
        ) : view === 'bag' ? (
          /* Bag Item List */
          <>
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
              {/* Fulfillment Switch */}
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
                  Pickup ({selectedStore.prepTime})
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
                  Delivery ({formatKES(DELIVERY_FEE_KES)})
                </button>
              </div>

              {/* Cart Items */}
              <ul className="divide-y divide-[#E6E3DD]">
                {items.map((item) => (
                  <li key={item.cartId} className="py-4 flex gap-3.5">
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-lg object-cover bg-[#F8F7F5] border border-[#E6E3DD] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-bold text-[#202124] leading-snug">
                          {item.name}
                        </h3>
                        <span className="text-sm font-bold text-[#202124] tabular-nums shrink-0">
                          {formatKES(item.unitPrice * item.quantity)}
                        </span>
                      </div>

                      <p className="text-xs text-[#5F6368] mt-0.5 leading-relaxed">
                        {[
                          item.recipeStyle,
                          item.sauce,
                          item.isCombo
                            ? `Combo: ${item.comboSide} · ${item.comboDrink}`
                            : null,
                        ]
                          .filter(Boolean)
                          .join(' · ') || 'Standard preparation'}
                      </p>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-[#E6E3DD] rounded-full p-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.cartId, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="w-7 h-7 rounded-full flex items-center justify-center text-[#202124] hover:bg-[#F8F7F5] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center text-xs font-bold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.cartId, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="w-7 h-7 rounded-full flex items-center justify-center text-[#202124] hover:bg-[#F8F7F5] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.cartId)}
                          aria-label={`Remove ${item.name} from bag`}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#5F6368] hover:text-[#E4002B] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Promo Code Box */}
              <div className="pt-2">
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag
                      className="w-4 h-4 text-[#5F6368] absolute left-3 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Promo code (e.g. CRUNCH5)"
                      aria-label="Promo code"
                      className="w-full pl-9 pr-3 py-2 text-xs bg-[#F8F7F5] border border-[#E6E3DD] rounded-lg text-[#202124] placeholder:text-[#5F6368] focus:outline-none focus:border-[#202124]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-[#202124] text-white text-xs font-bold hover:bg-black transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Apply
                  </button>
                </form>

                {promoError && (
                  <p className="text-xs text-[#E4002B] mt-1.5">{promoError}</p>
                )}

                {appliedPromoCode && (
                  <div className="mt-2 flex items-center justify-between text-xs bg-[#FFF5F7] border border-[#E4002B]/30 rounded-lg px-3 py-2">
                    <span className="font-semibold text-[#202124]">
                      Promo <strong className="text-[#E4002B]">{appliedPromoCode}</strong>{' '}
                      {discount > 0
                        ? `applied (-${formatKES(discount)})`
                        : matchedDeal
                        ? `(min ${formatKES(matchedDeal.minSubtotal)})`
                        : 'applied'}
                    </span>
                    <button
                      type="button"
                      onClick={() => onApplyPromoCode(null)}
                      className="text-[#5F6368] hover:text-[#202124] underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Totals & Checkout CTA */}
            <div className="p-4 sm:p-6 border-t border-[#E6E3DD] bg-[#F8F7F5] space-y-2 text-sm">
              <div className="flex justify-between text-[#5F6368]">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatKES(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#E4002B] font-semibold">
                  <span>Promo ({appliedPromoCode})</span>
                  <span className="tabular-nums">-{formatKES(discount)}</span>
                </div>
              )}
              {deliveryFee > 0 && (
                <div className="flex justify-between text-[#5F6368]">
                  <span>Delivery Fee</span>
                  <span className="tabular-nums">{formatKES(deliveryFee)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#5F6368]">
                <span>VAT (16%)</span>
                <span className="tabular-nums">{formatKES(tax)}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#202124] pt-2 border-t border-[#E6E3DD]">
                <span>Total</span>
                <span className="tabular-nums">{formatKES(total)}</span>
              </div>

              <button
                type="button"
                onClick={() => setView('checkout')}
                className="btn-animate btn-sheen w-full mt-3 py-3.5 rounded-full bg-[#E4002B] hover:bg-[#C20024] hover:shadow-md text-white text-sm font-bold uppercase tracking-wide cursor-pointer"
              >
                Continue to Checkout · {formatKES(total)}
              </button>
            </div>
          </>
        ) : (
          /* Checkout Verification Form */
          <form
            onSubmit={handlePlaceOrder}
            className="flex-1 flex flex-col overflow-hidden"
          >
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
              <button
                type="button"
                onClick={() => setView('bag')}
                className="text-xs font-bold text-[#202124] underline underline-offset-4 hover:text-[#E4002B] cursor-pointer"
              >
                &larr; Back to Bag ({items.length} items)
              </button>

              {formError && (
                <div className="p-3 rounded-lg bg-[#FFF5F7] border border-[#E4002B] text-xs font-medium text-[#E4002B]">
                  {formError}
                </div>
              )}

              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Amina Kamau"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F5] border border-[#E6E3DD] rounded-lg text-[#202124] focus:outline-none focus:border-[#202124]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5"
                >
                  Mobile Number
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+254 712 345 678"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F5] border border-[#E6E3DD] rounded-lg text-[#202124] focus:outline-none focus:border-[#202124]"
                />
              </div>

              {fulfillment === 'delivery' && (
                <div>
                  <label
                    htmlFor="checkout-address"
                    className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5"
                  >
                    Delivery Street Address
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    value={deliveryAddress}
                    onChange={(e) => onChangeDeliveryAddress(e.target.value)}
                    placeholder="Ngong Road, Kilimani, Apt 4B"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F5] border border-[#E6E3DD] rounded-lg text-[#202124] focus:outline-none focus:border-[#202124]"
                  />
                </div>
              )}

              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-2">
                  Payment Method
                </span>
                <div className="space-y-2">
                  {[
                    {
                      id: 'card-pickup' as const,
                      label: 'Pay with Card at Counter / Door',
                    },
                    {
                      id: 'cod' as const,
                      label: 'Cash on Delivery / Pickup',
                    },
                    {
                      id: 'apple-pay' as const,
                      label: 'Express Digital Wallet',
                    },
                  ].map((method) => (
                    <label
                      key={method.id}
                      className={`flex items-center gap-3 p-3 rounded-lg border text-sm font-medium cursor-pointer ${
                        paymentMethod === method.id
                          ? 'border-[#202124] bg-[#F8F7F5]'
                          : 'border-[#E6E3DD] bg-white'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={paymentMethod === method.id}
                        onChange={() => setPaymentMethod(method.id)}
                        className="accent-[#E4002B]"
                      />
                      <span>{method.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-6 border-t border-[#E6E3DD] bg-[#F8F7F5]">
              <div className="flex justify-between text-sm font-bold text-[#202124] mb-3">
                <span>Order Total</span>
                <span className="tabular-nums">{formatKES(total)}</span>
              </div>
              <button
                type="submit"
                className="btn-animate btn-sheen w-full py-3.5 rounded-full bg-[#E4002B] hover:bg-[#C20024] hover:shadow-md text-white text-sm font-bold uppercase tracking-wide cursor-pointer"
              >
                Place Order · {formatKES(total)}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
