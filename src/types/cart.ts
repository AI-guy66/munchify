export type FulfillmentMode = 'pickup' | 'delivery';

export interface CartItem {
  cartId: string;
  itemId: string;
  name: string;
  image: string;
  unitPrice: number;
  quantity: number;
  recipeStyle?: string;
  sauce?: string;
  isCombo?: boolean;
  comboSide?: string;
  comboDrink?: string;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  createdTimestamp?: number;
  fulfillment: FulfillmentMode;
  storeName: string;
  storeAddress: string;
  deliveryAddress?: string;
  customerName: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  tax: number;
  deliveryFee: number;
  total: number;
  pointsEarned: number;
}
