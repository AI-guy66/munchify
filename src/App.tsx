import { useEffect, useState } from 'react';
import { BagDrawer } from './components/BagDrawer';
import { DealsAndRewardsModal } from './components/DealsAndRewardsModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeritageStory } from './components/HeritageStory';
import { HeroSection } from './components/HeroSection';
import { ItemCustomizerModal } from './components/ItemCustomizerModal';
import { LocationBar } from './components/LocationBar';
import { MenuCatalog } from './components/MenuCatalog';
import { OrderTrackerModal } from './components/OrderTrackerModal';
import { StoreLocatorModal } from './components/StoreLocatorModal';
import {
  CategoryId,
  MENU_ITEMS,
  MenuItem,
  STORE_LOCATIONS,
  StoreLocation,
} from './data/menuData';
import { CartItem, FulfillmentMode, OrderRecord } from './types/cart';

const STORAGE_KEYS = {
  cart: 'munchify_cart_v2',
  fulfillment: 'munchify_fulfillment_v1',
  storeId: 'munchify_store_id_v1',
  address: 'munchify_delivery_addr_v1',
  points: 'munchify_reward_points_v1',
  history: 'munchify_order_history_v2',
};

function readJsonStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [cart, setCart] = useState<CartItem[]>(() =>
    readJsonStorage<CartItem[]>(STORAGE_KEYS.cart, [])
  );
  const [fulfillment, setFulfillment] = useState<FulfillmentMode>(() =>
    readJsonStorage<FulfillmentMode>(STORAGE_KEYS.fulfillment, 'pickup')
  );
  const [selectedStore, setSelectedStore] = useState<StoreLocation>(() => {
    const savedId = localStorage.getItem(STORAGE_KEYS.storeId);
    return (
      STORE_LOCATIONS.find((s) => s.id === savedId) ?? STORE_LOCATIONS[0]
    );
  });
  const [deliveryAddress, setDeliveryAddress] = useState<string>(
    () => localStorage.getItem(STORAGE_KEYS.address) || ''
  );
  const [rewardPoints, setRewardPoints] = useState<number>(() =>
    readJsonStorage<number>(STORAGE_KEYS.points, 250)
  );
  const [orderHistory, setOrderHistory] = useState<OrderRecord[]>(() =>
    readJsonStorage<OrderRecord[]>(STORAGE_KEYS.history, [])
  );
  const [appliedPromoCode, setAppliedPromoCode] = useState<string | null>(null);

  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [locatorOpen, setLocatorOpen] = useState(false);
  const [dealsTab, setDealsTab] = useState<'deals' | 'rewards' | null>(null);
  const [trackerOpen, setTrackerOpen] = useState(false);
  const [trackedOrder, setTrackedOrder] = useState<OrderRecord | null>(() =>
    orderHistory[0] ?? null
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.fulfillment, JSON.stringify(fulfillment));
  }, [fulfillment]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.storeId, selectedStore.id);
  }, [selectedStore]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.address, deliveryAddress);
  }, [deliveryAddress]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.points, JSON.stringify(rewardPoints));
  }, [rewardPoints]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(orderHistory));
  }, [orderHistory]);

  const scrollToMenu = (category: CategoryId = 'all') => {
    setActiveCategory(category);
    const el = document.getElementById('menu-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const addToBag = (newItem: Omit<CartItem, 'cartId'>) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (c) =>
          c.itemId === newItem.itemId &&
          c.recipeStyle === newItem.recipeStyle &&
          c.sauce === newItem.sauce &&
          Boolean(c.isCombo) === Boolean(newItem.isCombo) &&
          c.comboSide === newItem.comboSide &&
          c.comboDrink === newItem.comboDrink
      );
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + newItem.quantity,
        };
        return updated;
      }
      return [
        ...prev,
        {
          ...newItem,
          cartId: `${newItem.itemId}-${Date.now()}-${Math.random()
            .toString(36)
            .slice(2, 6)}`,
        },
      ];
    });
  };

  const handleQuickAdd = (item: MenuItem) => {
    addToBag({
      itemId: item.id,
      name: item.name,
      image: item.image,
      unitPrice: item.price,
      quantity: 1,
      recipeStyle: item.supportsRecipe ? 'Original Crunch' : undefined,
      sauce: item.supportsSauce ? 'Munchify Signature Sauce' : undefined,
      isCombo: false,
    });
  };

  const handleUpdateQuantity = (cartId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartId === cartId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartId: string) => {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const handleCompleteOrder = (order: OrderRecord) => {
    setRewardPoints((pts) => pts + order.pointsEarned);
    setOrderHistory((hist) => [order, ...hist]);
    setTrackedOrder(order);
    setCart([]);
    setAppliedPromoCode(null);
  };

  const handleOpenTrackerForOrder = (order?: OrderRecord) => {
    if (order) {
      setTrackedOrder(order);
    } else if (!trackedOrder && orderHistory[0]) {
      setTrackedOrder(orderHistory[0]);
    }
    setBagOpen(false);
    setDealsTab(null);
    setTrackerOpen(true);
  };

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const cartSubtotal = cart.reduce(
    (sum, i) => sum + i.unitPrice * i.quantity,
    0
  );

  const familyBucket = MENU_ITEMS.find((m) => m.id === 'bucket-8pc-feast');

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-[#202124] overflow-x-clip">
      <Header
        cartCount={cartCount}
        cartSubtotal={cartSubtotal}
        onOpenBag={() => setBagOpen(true)}
        onNavigateMenu={scrollToMenu}
        onOpenDeals={() => setDealsTab('deals')}
        onOpenLocations={() => setLocatorOpen(true)}
        onOpenRewards={() => setDealsTab('rewards')}
      />

      <LocationBar
        fulfillment={fulfillment}
        onChangeFulfillment={setFulfillment}
        selectedStore={selectedStore}
        deliveryAddress={deliveryAddress}
        onOpenLocator={() => setLocatorOpen(true)}
        activeOrderNumber={trackedOrder?.orderNumber ?? orderHistory[0]?.orderNumber}
        onOpenTracker={() => handleOpenTrackerForOrder()}
      />

      <main className="flex-1">
        <HeroSection
          onOrderItemById={(itemId) => {
            const targetItem =
              MENU_ITEMS.find((m) => m.id === itemId) ?? familyBucket;
            if (targetItem) {
              setCustomizingItem(targetItem);
            }
          }}
          onExploreMenu={() => scrollToMenu('all')}
        />

        <MenuCatalog
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onCustomizeItem={(item) => setCustomizingItem(item)}
          onQuickAdd={handleQuickAdd}
        />

        <HeritageStory
          onOpenRewards={() => setDealsTab('rewards')}
          onOpenLocations={() => setLocatorOpen(true)}
        />
      </main>

      <Footer
        onSelectCategory={scrollToMenu}
        onOpenDeals={() => setDealsTab('deals')}
        onOpenLocations={() => setLocatorOpen(true)}
        onOpenRewards={() => setDealsTab('rewards')}
        onOpenTracker={() => handleOpenTrackerForOrder()}
      />

      <ItemCustomizerModal
        key={customizingItem?.id ?? 'closed'}
        item={customizingItem}
        onClose={() => setCustomizingItem(null)}
        onAddToBag={(configuredItem) => {
          addToBag(configuredItem);
          setBagOpen(true);
        }}
      />

      <BagDrawer
        isOpen={bagOpen}
        onClose={() => setBagOpen(false)}
        items={cart}
        fulfillment={fulfillment}
        onChangeFulfillment={setFulfillment}
        selectedStore={selectedStore}
        deliveryAddress={deliveryAddress}
        onChangeDeliveryAddress={setDeliveryAddress}
        appliedPromoCode={appliedPromoCode}
        onApplyPromoCode={setAppliedPromoCode}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCompleteOrder={handleCompleteOrder}
        onTrackOrder={(order) => handleOpenTrackerForOrder(order)}
      />

      <StoreLocatorModal
        isOpen={locatorOpen}
        onClose={() => setLocatorOpen(false)}
        fulfillment={fulfillment}
        onChangeFulfillment={setFulfillment}
        selectedStore={selectedStore}
        onSelectStore={setSelectedStore}
        deliveryAddress={deliveryAddress}
        onSaveDeliveryAddress={setDeliveryAddress}
      />

      <DealsAndRewardsModal
        activeTab={dealsTab}
        onClose={() => setDealsTab(null)}
        onSwitchTab={(tab) => setDealsTab(tab)}
        onApplyDealCode={(code) => {
          setAppliedPromoCode(code);
          setBagOpen(true);
        }}
        onAddLinkedItem={(item) => {
          handleQuickAdd(item);
          setBagOpen(true);
        }}
        onTrackOrder={(order) => handleOpenTrackerForOrder(order)}
        rewardPoints={rewardPoints}
        orderHistory={orderHistory}
      />

      <OrderTrackerModal
        isOpen={trackerOpen}
        onClose={() => setTrackerOpen(false)}
        activeOrder={trackedOrder ?? orderHistory[0] ?? null}
        orderHistory={orderHistory}
        selectedStore={selectedStore}
        deliveryAddress={deliveryAddress}
        defaultFulfillment={fulfillment}
        onSelectOrderToTrack={(order) => setTrackedOrder(order)}
      />
    </div>
  );
}
