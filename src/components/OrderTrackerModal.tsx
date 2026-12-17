import { useEffect, useMemo, useState } from 'react';
import {
  Bike,
  Check,
  CheckCircle2,
  ChefHat,
  Clock,
  MapPin,
  Package,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  Store,
  X,
} from 'lucide-react';
import { formatKES, MENU_ITEMS, StoreLocation } from '../data/menuData';
import { FulfillmentMode, OrderRecord } from '../types/cart';

interface OrderTrackerModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeOrder: OrderRecord | null;
  orderHistory: OrderRecord[];
  selectedStore: StoreLocation;
  deliveryAddress: string;
  defaultFulfillment: FulfillmentMode;
  onSelectOrderToTrack: (order: OrderRecord) => void;
}

interface TrackingStage {
  id: string;
  title: string;
  subtitle: string;
  targetProgress: number;
}

const DELIVERY_STAGES: TrackingStage[] = [
  {
    id: 'confirmed',
    title: 'Order Confirmed',
    subtitle: 'Kitchen ticket received and assigned to the prep line.',
    targetProgress: 12,
  },
  {
    id: 'preparing',
    title: 'Frying & Packing Hot',
    subtitle: 'Chicken hand-breaded in 11 herbs & spices and sealed in insulated bag.',
    targetProgress: 42,
  },
  {
    id: 'enroute',
    title: 'Rider On the Way',
    subtitle: 'Dispatched from kitchen and navigating Nairobi streets toward you.',
    targetProgress: 78,
  },
  {
    id: 'delivered',
    title: 'Delivered',
    subtitle: 'Order handed off at your door. Enjoy the crunch!',
    targetProgress: 100,
  },
];

const PICKUP_STAGES: TrackingStage[] = [
  {
    id: 'confirmed',
    title: 'Order Confirmed',
    subtitle: 'Ticket queued at the Munchify branch kitchen.',
    targetProgress: 15,
  },
  {
    id: 'preparing',
    title: 'Frying & Baking Biscuits',
    subtitle: 'Pressure-frying crispy chicken and pulling fresh biscuits from the oven.',
    targetProgress: 52,
  },
  {
    id: 'packing',
    title: 'Quality Check & Sealing',
    subtitle: 'Double-checking dipping sauces, sides, and warm packaging.',
    targetProgress: 84,
  },
  {
    id: 'ready',
    title: 'Ready for Pickup',
    subtitle: 'Waiting on the Fast-Track Counter shelf under your ticket number.',
    targetProgress: 100,
  },
];

function createSampleOrder(
  mode: FulfillmentMode,
  store: StoreLocation,
  deliveryAddress: string
): OrderRecord {
  const sampleBucket = MENU_ITEMS[0];
  const sampleSides = MENU_ITEMS[9];
  const subtotal = sampleBucket.price + sampleSides.price;
  const deliveryFee = mode === 'delivery' ? 350 : 0;
  const tax = Math.round(subtotal * 0.16);
  return {
    orderNumber: 'MF-4829',
    createdAt: new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    }),
    createdTimestamp: Date.now(),
    fulfillment: mode,
    storeName: store.name,
    storeAddress: `${store.address}, ${store.cityStateZip}`,
    deliveryAddress:
      mode === 'delivery'
        ? deliveryAddress.trim() || 'Ngong Road, Kilimani, Nairobi'
        : undefined,
    customerName: 'Guest Simulation',
    items: [
      {
        cartId: 'sim-1',
        itemId: sampleBucket.id,
        name: sampleBucket.name,
        image: sampleBucket.image,
        unitPrice: sampleBucket.price,
        quantity: 1,
        recipeStyle: 'Original Crunch',
        sauce: 'Munchify Signature Sauce',
      },
      {
        cartId: 'sim-2',
        itemId: sampleSides.id,
        name: sampleSides.name,
        image: sampleSides.image,
        unitPrice: sampleSides.price,
        quantity: 1,
      },
    ],
    subtotal,
    discount: 0,
    tax,
    deliveryFee,
    total: subtotal + deliveryFee + tax,
    pointsEarned: Math.round(subtotal / 10),
  };
}

export function OrderTrackerModal({
  isOpen,
  onClose,
  activeOrder,
  orderHistory,
  selectedStore,
  deliveryAddress,
  defaultFulfillment,
  onSelectOrderToTrack,
}: OrderTrackerModalProps) {
  const [simMode, setSimMode] = useState<FulfillmentMode>(defaultFulfillment);
  const [progress, setProgress] = useState(14);
  const [isPlaying, setIsPlaying] = useState(true);

  const trackedOrder = useMemo(() => {
    if (activeOrder) return activeOrder;
    return createSampleOrder(simMode, selectedStore, deliveryAddress);
  }, [activeOrder, simMode, selectedStore, deliveryAddress]);

  const isSampleMode = !activeOrder;
  const stages =
    trackedOrder.fulfillment === 'delivery' ? DELIVERY_STAGES : PICKUP_STAGES;

  // Reset simulation to early active kitchen stage whenever modal opens or tracked order changes
  useEffect(() => {
    if (!isOpen) return;
    setProgress(12);
    setIsPlaying(true);
  }, [isOpen, trackedOrder.orderNumber, trackedOrder.fulfillment]);

  // Real-time ticking simulation loop
  useEffect(() => {
    if (!isOpen || !isPlaying) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setIsPlaying(false);
          return 100;
        }
        const step = prefersReducedMotion ? 10 : 4;
        return Math.min(100, prev + step);
      });
    }, 850);

    return () => window.clearInterval(interval);
  }, [isOpen, isPlaying]);

  if (!isOpen) return null;

  const activeStageIndex = (() => {
    if (progress >= 100) return 3;
    if (progress >= 65) return 2;
    if (progress >= 30) return 1;
    return 0;
  })();

  const currentStage = stages[activeStageIndex];
  const baseMinutes = trackedOrder.fulfillment === 'delivery' ? 28 : 14;
  const etaMinutes =
    progress >= 100
      ? 0
      : Math.max(1, Math.ceil(((100 - progress) / 100) * baseMinutes));

  const riderName =
    trackedOrder.orderNumber.charCodeAt(trackedOrder.orderNumber.length - 1) % 2 === 0
      ? 'Samuel Kiprop'
      : 'Grace Wanjiku';

  const handleNextStage = () => {
    const nextIdx = Math.min(3, activeStageIndex + 1);
    const nextTarget = stages[nextIdx].targetProgress;
    setProgress(nextTarget);
    if (nextTarget >= 100) {
      setIsPlaying(false);
    }
  };

  const handleReplay = () => {
    setProgress(10);
    setIsPlaying(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-black/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-tracker-title"
    >
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[92dvh] flex flex-col overflow-hidden shadow-2xl">
        {/* Top Modal Header */}
        <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[#E6E3DD] flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#E4002B]">
              {isSampleMode ? 'Interactive Demo Tracker' : 'Live Order Status'} · #{trackedOrder.orderNumber}
            </p>
            <h2
              id="order-tracker-title"
              className="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-[#202124] truncate"
            >
              {trackedOrder.storeName}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close live order tracker"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#202124] hover:bg-[#F8F7F5] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          {/* Switch between Recent Orders or Sample Mode Toggle */}
          {isSampleMode ? (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-[#F8F7F5] border border-[#E6E3DD]">
              <p className="text-xs text-[#5F6368] leading-snug">
                No completed order yet — previewing live tracking simulation. Switch fulfillment mode:
              </p>
              <div className="inline-flex items-center p-1 bg-white border border-[#E6E3DD] rounded-lg shrink-0 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => setSimMode('delivery')}
                  className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                    simMode === 'delivery'
                      ? 'bg-[#202124] text-white'
                      : 'text-[#5F6368] hover:text-[#202124]'
                  }`}
                >
                  Delivery
                </button>
                <button
                  type="button"
                  onClick={() => setSimMode('pickup')}
                  className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                    simMode === 'pickup'
                      ? 'bg-[#202124] text-white'
                      : 'text-[#5F6368] hover:text-[#202124]'
                  }`}
                >
                  Pickup
                </button>
              </div>
            </div>
          ) : orderHistory.length > 1 ? (
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              <span className="text-xs font-bold uppercase tracking-wider text-[#5F6368] shrink-0">
                Your Orders:
              </span>
              {orderHistory.slice(0, 4).map((ord) => {
                const selected = ord.orderNumber === trackedOrder.orderNumber;
                return (
                  <button
                    key={ord.orderNumber}
                    type="button"
                    onClick={() => onSelectOrderToTrack(ord)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                      selected
                        ? 'bg-[#202124] text-white border-[#202124]'
                        : 'bg-[#F8F7F5] text-[#202124] border-[#E6E3DD] hover:bg-[#ECE9E2]'
                    }`}
                  >
                    #{ord.orderNumber} · {ord.fulfillment === 'delivery' ? 'Delivery' : 'Pickup'}
                  </button>
                );
              })}
            </div>
          ) : null}

          {/* Dark Status Summary Banner */}
          <div className="rounded-xl bg-[#202124] text-white p-4 sm:p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#FF4D6A] mb-1">
                  {trackedOrder.fulfillment === 'delivery' ? 'Nairobi Express Delivery' : 'Fast-Track Counter Pickup'}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight">
                  {currentStage.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/80 mt-1">
                  {currentStage.subtitle}
                </p>
              </div>

              <div className="sm:text-right shrink-0 bg-white/10 rounded-lg px-3.5 py-2.5 self-start sm:self-auto">
                <p className="text-[11px] font-bold uppercase tracking-wider text-white/70">
                  {progress >= 100
                    ? trackedOrder.fulfillment === 'delivery'
                      ? 'Arrived'
                      : 'Counter Ready'
                    : 'Estimated Time'}
                </p>
                <p className="font-display text-2xl sm:text-3xl font-extrabold tabular-nums text-white">
                  {progress >= 100 ? '0 min' : `${etaMinutes} min`}
                </p>
              </div>
            </div>

            {/* Route / Kitchen Progress Visualizer */}
            <div className="pt-2">
              <div className="flex items-center justify-between text-[11px] font-semibold text-white/75 mb-2 gap-2">
                <span className="inline-flex items-center gap-1.5 truncate">
                  <Store className="w-3.5 h-3.5 text-[#FF4D6A] shrink-0" aria-hidden="true" />
                  <span className="truncate">{trackedOrder.storeName}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 truncate">
                  <MapPin className="w-3.5 h-3.5 text-[#FF4D6A] shrink-0" aria-hidden="true" />
                  <span className="truncate">
                    {trackedOrder.fulfillment === 'delivery'
                      ? trackedOrder.deliveryAddress || 'Kilimani, Nairobi'
                      : 'Pickup Shelf'}
                  </span>
                </span>
              </div>

              <div className="relative h-8 flex items-center">
                {/* Track Background */}
                <div className="w-full h-2 rounded-full bg-white/15 overflow-hidden">
                  <div
                    className="h-full bg-[#E4002B] rounded-full transition-all duration-700 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                {/* Moving Courier / Chef Marker */}
                <div
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white text-[#E4002B] shadow-md flex items-center justify-center transition-all duration-700 ease-out border-2 border-[#E4002B]"
                  style={{ left: `${Math.max(4, Math.min(96, progress))}%` }}
                  aria-hidden="true"
                >
                  {trackedOrder.fulfillment === 'delivery' ? (
                    <Bike className="w-4 h-4" />
                  ) : progress >= 100 ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    <ChefHat className="w-4 h-4" />
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* 4-Stage Milestone List */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#5F6368]">
              Live Milestones
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {stages.map((stage, idx) => {
                const isDone = idx < activeStageIndex || progress >= 100;
                const isCurrent = idx === activeStageIndex && progress < 100;
                return (
                  <div
                    key={stage.id}
                    className={`p-3.5 rounded-xl border transition-colors ${
                      isCurrent
                        ? 'border-[#E4002B] bg-[#FFF5F7]'
                        : isDone
                        ? 'border-[#202124]/20 bg-[#F8F7F5]'
                        : 'border-[#E6E3DD] bg-white opacity-70'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 tabular-nums ${
                          isDone
                            ? 'bg-[#202124] text-white'
                            : isCurrent
                            ? 'bg-[#E4002B] text-white'
                            : 'bg-[#E6E3DD] text-[#5F6368]'
                        }`}
                      >
                        {isDone ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#202124] leading-snug">
                          {stage.title}
                        </p>
                        <p className="text-xs text-[#5F6368] mt-0.5 leading-relaxed">
                          {stage.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Rider / Kitchen Details + Items Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-4 rounded-xl bg-[#F8F7F5] border border-[#E6E3DD] space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#5F6368]">
                {trackedOrder.fulfillment === 'delivery' ? 'Courier Assignment' : 'Pickup Counter Info'}
              </p>
              {trackedOrder.fulfillment === 'delivery' ? (
                <>
                  <div className="flex items-center gap-2 text-sm font-bold text-[#202124]">
                    <Bike className="w-4 h-4 text-[#E4002B] shrink-0" aria-hidden="true" />
                    <span>{riderName}</span>
                  </div>
                  <p className="text-xs text-[#5F6368]">
                    Nairobi Express Motorbike · Insulated Hot Bag
                  </p>
                  <p className="text-xs text-[#202124] font-medium truncate">
                    Drop-off: {trackedOrder.deliveryAddress || 'Kilimani, Nairobi'}
                  </p>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-2 text-sm font-bold text-[#202124]">
                    <Package className="w-4 h-4 text-[#E4002B] shrink-0" aria-hidden="true" />
                    <span>Ticket #{trackedOrder.orderNumber}</span>
                  </div>
                  <p className="text-xs text-[#5F6368]">
                    {trackedOrder.storeAddress}
                  </p>
                  <p className="text-xs text-[#202124] font-medium inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#E4002B]" aria-hidden="true" />
                    <span>Placed at {trackedOrder.createdAt}</span>
                  </p>
                </>
              )}
            </div>

            <div className="p-4 rounded-xl bg-[#F8F7F5] border border-[#E6E3DD] space-y-2">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#5F6368]">
                  Order Items
                </p>
                <span className="text-xs font-bold text-[#202124] tabular-nums">
                  {formatKES(trackedOrder.total)}
                </span>
              </div>
              <ul className="space-y-1 text-xs text-[#202124]">
                {trackedOrder.items.slice(0, 3).map((it) => (
                  <li key={it.cartId} className="flex justify-between gap-2">
                    <span className="truncate">
                      {it.quantity}x {it.name}
                    </span>
                    <span className="tabular-nums shrink-0 text-[#5F6368]">
                      {formatKES(it.unitPrice * it.quantity)}
                    </span>
                  </li>
                ))}
                {trackedOrder.items.length > 3 && (
                  <li className="text-[#5F6368]">
                    +{trackedOrder.items.length - 3} more item(s)
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>

        {/* Simulation Playback Footer */}
        <div className="px-4 sm:px-6 py-3.5 border-t border-[#E6E3DD] bg-[#F8F7F5] flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (progress >= 100) {
                  handleReplay();
                } else {
                  setIsPlaying((p) => !p);
                }
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#202124] hover:bg-black text-white text-xs font-bold cursor-pointer"
            >
              {progress >= 100 ? (
                <>
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Replay</span>
                </>
              ) : isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Resume</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleNextStage}
              disabled={progress >= 100}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E6E3DD] bg-white hover:bg-[#ECE9E2] disabled:opacity-50 disabled:cursor-not-allowed text-[#202124] text-xs font-bold cursor-pointer"
            >
              <SkipForward className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Next Stage</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-full bg-[#E4002B] hover:bg-[#C20024] text-white text-xs font-bold uppercase tracking-wide cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
