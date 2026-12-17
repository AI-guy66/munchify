export type CategoryId =
  | 'all'
  | 'buckets'
  | 'sandwiches'
  | 'tenders'
  | 'combos'
  | 'sides'
  | 'sauces';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  price: number;
  calories: string;
  description: string;
  image: string;
  featured?: boolean;
  tag?: string;
  supportsRecipe?: boolean;
  supportsCombo?: boolean;
  supportsSauce?: boolean;
  visualType?: 'photo' | 'drink' | 'sauce';
  accentColor?: string;
}

export interface StoreLocation {
  id: string;
  name: string;
  address: string;
  cityStateZip: string;
  distance: string;
  prepTime: string;
  hours: string;
  driveThru: boolean;
}

export interface DealOffer {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  discountType: 'fixed' | 'percent' | 'free-item';
  value: number;
  minSubtotal: number;
  linkedItemId?: string;
}

export const IMAGES = {
  heroFeast: '/src/assets/images/hero_munchify_feast_1797448434893.jpg',
  bucket: '/src/assets/images/category_chicken_bucket_1797448434470.jpg',
  sandwich: '/src/assets/images/category_crispy_sandwich_1797448434851.jpg',
  tenders: '/src/assets/images/category_chicken_tenders_1797448434985.jpg',
  sides: '/src/assets/images/category_sides_biscuits_1797448436350.jpg',
  promoBox: '/src/assets/images/promo_spicy_box_1797448435762.jpg',
};

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'Full Menu' },
  { id: 'buckets', label: 'Buckets' },
  { id: 'sandwiches', label: 'Sandwiches' },
  { id: 'tenders', label: 'Tenders' },
  { id: 'combos', label: 'Boxes & Combos' },
  { id: 'sides', label: 'Sides & Biscuits' },
  { id: 'sauces', label: 'Sauces & Drinks' },
];

export function formatKES(amount: number): string {
  return `KES ${Math.round(amount).toLocaleString('en-KE')}`;
}

export const COMBO_UPCHARGE_KES = 450;
export const DELIVERY_FEE_KES = 350;

export const RECIPE_STYLES = [
  { id: 'original', name: 'Original Crunch', note: '11 herbs & spices', upcharge: 0 },
  { id: 'extra-crispy', name: 'Extra Crispy', note: 'Double-dredged golden crunch', upcharge: 0 },
  { id: 'nashville-hot', name: 'Nashville Hot', note: 'Smoky cayenne glaze', upcharge: 100 },
];

export const SAUCE_OPTIONS = [
  'Munchify Signature Sauce',
  'Honey BBQ',
  'Creamy Ranch',
  'Honey Mustard',
  'Nashville Pepper Mayo',
];

export const COMBO_SIDES = [
  'Seasoned Secret-Recipe Fries',
  'Mashed Potatoes & Gravy',
  'Three-Cheese Mac & Cheese',
  'Classic Homestyle Coleslaw',
];

export const COMBO_DRINKS = [
  'Iced Cola (Large)',
  'Sweet Peach Tea',
  'Crisp Lemon-Lime Soda',
  'Fresh Squeezed Lemonade',
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'bucket-8pc-feast',
    name: '8pc Family Bucket Meal',
    category: 'buckets',
    categoryLabel: 'Family Bucket',
    price: 3250,
    calories: '2,380–3,120 cal',
    description:
      'Eight hand-breaded bone-in drumsticks, thighs, and breasts paired with two large homestyle sides and four warm buttermilk biscuits.',
    image: IMAGES.bucket,
    featured: true,
    tag: 'Most Popular',
    supportsRecipe: true,
    supportsSauce: true,
  },
  {
    id: 'bucket-12pc-only',
    name: '12pc Signature Chicken Bucket',
    category: 'buckets',
    categoryLabel: 'Chicken Bucket',
    price: 3850,
    calories: '2,840–3,600 cal',
    description:
      'Twelve freshly pressure-fried pieces cooked golden to order in our signature 11-spice blend. Built for sharing.',
    image: IMAGES.heroFeast,
    supportsRecipe: true,
    supportsSauce: true,
  },
  {
    id: 'bucket-16pc-party',
    name: '16pc Crunch Party Feast',
    category: 'buckets',
    categoryLabel: 'Party Bucket',
    price: 4950,
    calories: '4,120–5,200 cal',
    description:
      'Sixteen pieces of bone-in chicken, three large classic sides, eight flaky buttermilk biscuits, and six dipping cups.',
    image: IMAGES.bucket,
    tag: 'Feeds 6–8',
    supportsRecipe: true,
    supportsSauce: true,
  },
  {
    id: 'sandwich-classic-crunch',
    name: 'Munchify Classic Crispy Sandwich',
    category: 'sandwiches',
    categoryLabel: 'Chicken Sandwich',
    price: 850,
    calories: '650 cal',
    description:
      'Extra-thick double-breaded chicken breast fillet on a toasted buttery brioche bun with crisp dill pickles and signature sauce.',
    image: IMAGES.sandwich,
    featured: true,
    tag: 'Fan Favorite',
    supportsCombo: true,
    supportsSauce: true,
  },
  {
    id: 'sandwich-spicy-brioche',
    name: 'Spicy Pepper Crunch Sandwich',
    category: 'sandwiches',
    categoryLabel: 'Spicy Sandwich',
    price: 900,
    calories: '680 cal',
    description:
      'Crispy buttermilk-brined chicken breast glazed with smoky chili oil, crisp crinkle pickles, and Nashville pepper mayo.',
    image: IMAGES.sandwich,
    supportsCombo: true,
    supportsSauce: true,
  },
  {
    id: 'tenders-5pc-basket',
    name: '5pc Hand-Breaded Tenders Box',
    category: 'tenders',
    categoryLabel: 'Chicken Tenders',
    price: 1350,
    calories: '940 cal',
    description:
      'Five all-white-meat crispy tenders served with seasoned fries, a warm buttermilk biscuit, and two dipping sauces.',
    image: IMAGES.tenders,
    featured: true,
    supportsRecipe: true,
    supportsCombo: true,
    supportsSauce: true,
  },
  {
    id: 'tenders-8pc-share',
    name: '8pc Crispy Tenders Share Pack',
    category: 'tenders',
    categoryLabel: 'Chicken Tenders',
    price: 1950,
    calories: '1,120 cal',
    description:
      'Eight crisp hand-breaded tenders ready for dipping with four cups of Munchify Signature, Honey BBQ, or Ranch.',
    image: IMAGES.tenders,
    supportsRecipe: true,
    supportsSauce: true,
  },
  {
    id: 'combo-7-fillup-box',
    name: 'KES 950 Munchify Fill-Up Box',
    category: 'combos',
    categoryLabel: 'Value Box',
    price: 950,
    calories: '1,080 cal',
    description:
      'Three crispy tenders, creamy mashed potatoes with savory gravy, seasoned fries, a flaky biscuit, and an ice-cold fountain drink.',
    image: IMAGES.promoBox,
    featured: true,
    tag: 'Limited Time',
    supportsRecipe: true,
    supportsSauce: true,
  },
  {
    id: 'combo-big-crunch-meal',
    name: 'Big Crunch Sandwich & Tenders Meal',
    category: 'combos',
    categoryLabel: 'Combo Box',
    price: 1650,
    calories: '1,420 cal',
    description:
      'Our Classic Crispy Sandwich plus two hand-breaded tenders, baked mac & cheese, seasoned fries, and a large iced beverage.',
    image: IMAGES.promoBox,
    supportsSauce: true,
  },
  {
    id: 'sides-gravy-biscuit-trio',
    name: 'Biscuits, Gravy & Fries Trio',
    category: 'sides',
    categoryLabel: 'Homestyle Sides',
    price: 880,
    calories: '790 cal',
    description:
      'Two golden honey-brushed buttermilk biscuits paired with whipped mashed potatoes, rich savory gravy, and crisp seasoned fries.',
    image: IMAGES.sides,
    featured: true,
  },
  {
    id: 'sides-4pc-biscuits',
    name: '4 Warm Buttermilk Biscuits',
    category: 'sides',
    categoryLabel: 'Bakery',
    price: 520,
    calories: '720 cal',
    description:
      'Baked fresh every hour for flaky golden layers and a rich buttermilk finish.',
    image: IMAGES.sides,
  },
  {
    id: 'sides-large-mashed-gravy',
    name: 'Large Mashed Potatoes & Gravy',
    category: 'sides',
    categoryLabel: 'Classic Side',
    price: 580,
    calories: '310 cal',
    description:
      'Velvety whipped potatoes topped generously with our slow-simmered peppered brown gravy.',
    image: IMAGES.sides,
  },
  {
    id: 'sauce-flight-pack',
    name: '4-Cup Signature Dipping Flight',
    category: 'sauces',
    categoryLabel: 'Sauces',
    price: 320,
    calories: '320 cal',
    description:
      'Four generous dipping cups: Munchify Signature, Smoky Honey BBQ, Buttermilk Ranch, and Tangy Honey Mustard.',
    image: IMAGES.tenders,
    visualType: 'sauce',
    accentColor: '#E4002B',
  },
  {
    id: 'drink-iced-cola-pitcher',
    name: 'Half-Gallon Sweet Tea & Citrus Cooler',
    category: 'sauces',
    categoryLabel: 'Beverages',
    price: 650,
    calories: '420 cal',
    description:
      'Fresh-brewed southern sweet tea or crisp fountain cola chilled to order for bucket meals.',
    image: IMAGES.promoBox,
    visualType: 'drink',
    accentColor: '#202124',
  },
];

export const STORE_LOCATIONS: StoreLocation[] = [
  {
    id: 'loc-westlands',
    name: 'Munchify Westlands Sarit Kitchen',
    address: 'Karuna Road, Sarit Centre',
    cityStateZip: 'Westlands, Nairobi',
    distance: '1.2 km',
    prepTime: '10–14 min',
    hours: 'Open until 11:00 PM',
    driveThru: false,
  },
  {
    id: 'loc-cbd',
    name: 'Munchify Kimathi Street CBD',
    address: 'Kimathi Street, Corner House',
    cityStateZip: 'Nairobi CBD, Nairobi',
    distance: '2.4 km',
    prepTime: '12–16 min',
    hours: 'Open until 10:30 PM',
    driveThru: false,
  },
  {
    id: 'loc-kilimani',
    name: 'Munchify Kilimani Yaya Drive-Thru',
    address: 'Argwings Kodhek Road, Yaya Centre',
    cityStateZip: 'Kilimani, Nairobi',
    distance: '4.1 km',
    prepTime: '10–15 min',
    hours: 'Open until 11:30 PM',
    driveThru: true,
  },
  {
    id: 'loc-thika-road',
    name: 'Munchify Garden City Drive-Thru',
    address: 'Thika Superhighway, Garden City Mall',
    cityStateZip: 'Roysambu, Nairobi',
    distance: '9.8 km',
    prepTime: '8–12 min',
    hours: 'Open until 11:30 PM',
    driveThru: true,
  },
  {
    id: 'loc-karen',
    name: 'Munchify The Hub Karen',
    address: 'Dagoretti Road, The Hub',
    cityStateZip: 'Karen, Nairobi',
    distance: '12.5 km',
    prepTime: '12–16 min',
    hours: 'Open until 10:30 PM',
    driveThru: true,
  },
];

export const DEALS: DealOffer[] = [
  {
    id: 'deal-crunch5',
    code: 'CRUNCH5',
    title: 'KES 500 Off Any Family Bucket',
    subtitle: 'Valid on orders KES 2,500 or more for pickup or delivery.',
    discountType: 'fixed',
    value: 500,
    minSubtotal: 2500,
  },
  {
    id: 'deal-fillup',
    code: 'FILLUP7',
    title: 'KES 950 Fill-Up Box Special',
    subtitle: '3 Crispy Tenders, Mashed Potatoes, Fries, Biscuit & Drink for KES 950.',
    discountType: 'fixed',
    value: 0,
    minSubtotal: 0,
    linkedItemId: 'combo-7-fillup-box',
  },
  {
    id: 'deal-crispy15',
    code: 'MUNCH15',
    title: '15% Off Whole Order',
    subtitle: 'Save 15% automatically when your bag reaches KES 2,200 or more.',
    discountType: 'percent',
    value: 15,
    minSubtotal: 2200,
  },
];
