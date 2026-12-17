export type MenuCategoryId = 'coffee' | 'cold-drinks' | 'snacks' | 'desserts';

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  name: string;
  description: string;
  price: number;
  note: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
}

export interface SignatureItem {
  id: string;
  name: string;
  categoryLabel: string;
  originNote: string;
  description: string;
  price: number;
  image: string;
  imageAlt: string;
  objectPosition?: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  spot: string;
  aspectClass: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  role: string;
  rating: number;
  quote: string;
  orderedItem: string;
}

export interface CafeHoursRow {
  days: string;
  hours: string;
}

export const CAFE_INFO = {
  name: 'Veranda Roasters',
  city: 'Indiranagar, Bengaluru',
  tagline: 'Slow-roasted mornings, sunlit conversations.',
  addressLine1: '42, 12th Main Road, HAL 2nd Stage',
  addressLine2: 'Indiranagar, Bengaluru 560038',
  phoneDisplay: '+91 80 4123 8910',
  whatsappNumber: '918041238910',
  instagramHandle: '@verandaroasters.blr',
  instagramUrl: 'https://instagram.com/verandaroasters.blr',
  coordinates: {
    lat: 12.9718,
    lng: 77.6412,
  },
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=12.9718,77.6412',
} as const;

export const CAFE_IMAGES = {
  hero: '/src/assets/images/hero_veranda_cafe_1797152292688.jpg',
  espresso: '/src/assets/images/espresso_pour_over_1797152294068.jpg',
  coldDrinks: '/src/assets/images/iced_craft_drinks_1797152293253.jpg',
  savoryPlates: '/src/assets/images/savory_cafe_plates_1797152294853.jpg',
  desserts: '/src/assets/images/artisan_pastries_desserts_1797152294429.jpg',
  patio: '/src/assets/images/sunlit_patio_corner_1797152295603.jpg',
} as const;

export const MENU_CATEGORIES: { id: MenuCategoryId; label: string }[] = [
  { id: 'coffee', label: 'Coffee' },
  { id: 'cold-drinks', label: 'Cold Drinks' },
  { id: 'snacks', label: 'Snacks' },
  { id: 'desserts', label: 'Desserts' },
];

export const MENU_ITEMS: MenuItem[] = [
  // Coffee
  {
    id: 'flat-white',
    category: 'coffee',
    name: 'Estate Velvet Flat White',
    description:
      'Double ristretto of our Chikmagalur Ratnagiri Estate roast folded into silky micro-foam.',
    price: 240,
    note: 'Medium Roast · Oat milk +₹40',
    image: CAFE_IMAGES.espresso,
    imageAlt: 'Ceramic cup of velvet flat white with rosetta latte art',
    objectPosition: '32% 65%',
  },
  {
    id: 'v60-pourover',
    category: 'coffee',
    name: 'Single-Estate V60 Pour Over',
    description:
      'Hand-brewed light roast from Balmaadi Estate with notes of roasted almond, bergamot, and jaggery.',
    price: 260,
    note: 'Light Roast · 240 ml carafe',
    image: CAFE_IMAGES.espresso,
    imageAlt: 'Glass V60 pour-over carafe brewing amber filter coffee',
    objectPosition: '76% 45%',
  },
  {
    id: 'jaggery-cortado',
    category: 'coffee',
    name: 'Spiced Palm Jaggery Cortado',
    description:
      'Equal parts espresso and steamed milk kissed with organic Coorg palm jaggery and green cardamom.',
    price: 230,
    note: 'House Signature · Served warm',
    image: CAFE_IMAGES.patio,
    imageAlt: 'Spiced cortado in speckled stoneware cup on marble veranda table',
    objectPosition: '55% 68%',
  },
  {
    id: 'kaapi-macchiato',
    category: 'coffee',
    name: 'Veranda Filter Kaapi Brew',
    description:
      'Traditional brass-decoction Arabica-chicory blend pulled briskly with frothy A2 farm milk.',
    price: 190,
    note: 'Heritage Roast · Low acidity',
    image: CAFE_IMAGES.hero,
    imageAlt: 'Barista preparing fresh coffee behind the teak espresso counter',
    objectPosition: '30% 55%',
  },

  // Cold Drinks
  {
    id: 'citrus-espresso-tonic',
    category: 'cold-drinks',
    name: 'Nagpur Orange Espresso Tonic',
    description:
      'Bright double espresso layered over chilled botanical tonic water, thyme sprig, and dehydrated citrus.',
    price: 280,
    note: 'Refreshing · Zero dairy',
    image: CAFE_IMAGES.coldDrinks,
    imageAlt: 'Tall ribbed glass of iced espresso tonic garnished with dried orange slice',
    objectPosition: '22% 52%',
  },
  {
    id: 'vietnamese-cold-brew',
    category: 'cold-drinks',
    name: '18-Hour Cascara Cold Brew Latte',
    description:
      'Slow-steeped Chikmagalur cold brew swirled with house-made vanilla bean cream over crystal ice.',
    price: 270,
    note: 'Velvety · Lightly sweetened',
    image: CAFE_IMAGES.coldDrinks,
    imageAlt: 'Layered iced cold brew latte with metallic straw in sunlight',
    objectPosition: '50% 52%',
  },
  {
    id: 'uji-matcha-cloud',
    category: 'cold-drinks',
    name: 'Ceremonial Uji Iced Matcha',
    description:
      'First-harvest stone-ground Kyoto matcha hand-whisked over cold almond-oat milk and mineral ice.',
    price: 310,
    note: 'Vegan · Ceremonial grade',
    image: CAFE_IMAGES.coldDrinks,
    imageAlt: 'Vibrant green iced ceremonial matcha latte in ribbed glass',
    objectPosition: '78% 52%',
  },
  {
    id: 'salted-caramel-shake',
    category: 'cold-drinks',
    name: 'Roasted Hazelnut Iced Mocha',
    description:
      '70% Idukki dark chocolate ganache whisked with cold espresso, toasted hazelnut milk, and sea salt.',
    price: 290,
    note: 'Rich · House chocolate',
    image: CAFE_IMAGES.savoryPlates,
    imageAlt: 'Chilled iced coffee glass beside ceramic filter coffee cup',
    objectPosition: '72% 24%',
  },

  // Snacks
  {
    id: 'avocado-sourdough',
    category: 'snacks',
    name: 'Charred Sourdough & Poached Egg',
    description:
      '36-hour fermented country sourdough topped with smashed avocado, soft-poached egg, chili crisp, and herbs.',
    price: 420,
    note: 'All-Day Brunch · Free-range egg',
    image: CAFE_IMAGES.savoryPlates,
    imageAlt: 'Charred sourdough toast topped with smashed avocado and poached egg',
    objectPosition: '18% 62%',
  },
  {
    id: 'pesto-focaccia',
    category: 'snacks',
    name: 'Basil Pesto & Burrata Panini',
    description:
      'Pressed rosemary focaccia filled with house walnut pesto, heirloom tomatoes, arugula, and creamy burrata.',
    price: 390,
    note: 'Vegetarian · Served with greens',
    image: CAFE_IMAGES.savoryPlates,
    imageAlt: 'Pressed pesto focaccia panini with fresh arugula salad',
    objectPosition: '50% 55%',
  },
  {
    id: 'rosemary-wedges',
    category: 'snacks',
    name: 'Truffle & Rosemary Baby Wedges',
    description:
      'Twice-baked Nilgiri baby potatoes tossed in Maldon sea salt, crisp rosemary, and roasted garlic aioli.',
    price: 280,
    note: 'Shareable · Gluten-free',
    image: CAFE_IMAGES.savoryPlates,
    imageAlt: 'Golden rosemary potato wedges served with roasted garlic dip',
    objectPosition: '85% 65%',
  },
  {
    id: 'butter-croissant-plate',
    category: 'snacks',
    name: 'Cultured Butter Croissant & Jam',
    description:
      '27-layer French-butter viennoiserie baked at 6:30 AM, served warm with whipped butter and seasonal preserve.',
    price: 210,
    note: 'Baked Fresh Daily · Vegetarian',
    image: CAFE_IMAGES.desserts,
    imageAlt: 'Flaky golden laminated croissant on speckled ceramic plate',
    objectPosition: '28% 62%',
  },

  // Desserts
  {
    id: 'basque-cheesecake',
    category: 'desserts',
    name: 'Caramelized Basque Burnt Cheesecake',
    description:
      'Custardy vanilla-bean cheesecake baked at high heat for a blistered top, served with fresh berries.',
    price: 340,
    note: 'Bestseller · Egg-based',
    image: CAFE_IMAGES.desserts,
    imageAlt: 'Slice of caramelized Basque burnt cheesecake topped with fresh berries',
    objectPosition: '62% 38%',
  },
  {
    id: 'idukki-hazelnut-tart',
    category: 'desserts',
    name: 'Idukki Dark Chocolate Hazelnut Tart',
    description:
      'Crisp cocoa sablé shell filled with silky 70% single-origin dark chocolate ganache and roasted Piedmont hazelnuts.',
    price: 320,
    note: 'Contains Nuts · Rich cocoa',
    image: CAFE_IMAGES.desserts,
    imageAlt: 'Dark chocolate tart dusted with cocoa and topped with roasted hazelnuts',
    objectPosition: '76% 74%',
  },
  {
    id: 'cardamom-morning-bun',
    category: 'desserts',
    name: 'Cardamom & Orange Morning Knot',
    description:
      'Laminated brioche dough braided with crushed green cardamom, brown sugar, and glazed with Nagpur orange.',
    price: 220,
    note: 'Warm from the oven · Vegetarian',
    image: CAFE_IMAGES.patio,
    imageAlt: 'Warm laminated morning pastry beside cappuccino on veranda table',
    objectPosition: '68% 78%',
  },
  {
    id: 'espresso-tiramisu-cup',
    category: 'desserts',
    name: 'Veranda Espresso Mascarpone Pot',
    description:
      'Savoiardi biscuits steeped in freshly pulled espresso layered with whipped mascarpone and raw cacao.',
    price: 310,
    note: 'House Classic · Coffee-infused',
    image: CAFE_IMAGES.espresso,
    imageAlt: 'Specialty espresso pairing on warm oak table',
    objectPosition: '36% 62%',
  },
];

export const SIGNATURE_ITEMS: SignatureItem[] = [
  {
    id: 'sig-espresso-tonic',
    name: 'Nagpur Orange Espresso Tonic',
    categoryLabel: 'Cold Craft · Bestseller',
    originNote: 'Ratnagiri Estate · Washed Arabica · Chilled Citrus',
    description:
      'Our most-ordered Bengaluru afternoon refresher. Crisp quinine botanicals meet a honeyed double shot over hand-cut crystal ice.',
    price: 280,
    image: CAFE_IMAGES.coldDrinks,
    imageAlt: 'Nagpur Orange Espresso Tonic, cold brew latte, and iced matcha on travertine',
    objectPosition: '22% 50%',
  },
  {
    id: 'sig-basque',
    name: 'Caramelized Basque Burnt Cheesecake',
    categoryLabel: 'Bakehouse · House Favorite',
    originNote: 'Madagascar Vanilla · Whipped Cream Cheese · Berry Compote',
    description:
      'Baked in small batches every morning until the crust turns deep mahogany while the center stays impossibly molten and light.',
    price: 340,
    image: CAFE_IMAGES.desserts,
    imageAlt: 'Caramelized Basque burnt cheesecake, butter croissant, and hazelnut tart',
    objectPosition: '60% 42%',
  },
  {
    id: 'sig-v60',
    name: 'Single-Estate V60 Pour Over',
    categoryLabel: 'Brew Bar · Roaster Pick',
    originNote: 'Balmaadi Estate, Nilgiris · 1,450m Elevation · Floral & Nutty',
    description:
      'Brewed tableside at 93°C in a glass carafe so every delicate floral aroma and clean jaggery sweetness shines through.',
    price: 260,
    image: CAFE_IMAGES.espresso,
    imageAlt: 'Single-estate V60 pour-over brewing alongside ceramic flat white',
    objectPosition: '62% 50%',
  },
  {
    id: 'sig-avocado-toast',
    name: 'Charred Sourdough & Poached Egg',
    categoryLabel: 'Kitchen · All-Day Brunch',
    originNote: '36-Hr Country Levain · Hass Avocado · House Chili Crisp',
    description:
      'Thick-cut sourdough blistered in olive oil, layered with bright lemon-tossed avocado, poached egg, and crunchy sesame chili oil.',
    price: 420,
    image: CAFE_IMAGES.savoryPlates,
    imageAlt: 'Charred sourdough avocado toast, focaccia panini, and potato wedges',
    objectPosition: '25% 58%',
  },
  {
    id: 'sig-patio-pairing',
    name: 'The Veranda Morning Pairing',
    categoryLabel: 'Morning Ritual · Set for One',
    originNote: 'Spiced Palm Cortado · Cultured Butter Croissant · Fresh Jam',
    description:
      'Built for slow Indiranagar mornings in our cane-chair garden corner—flaky warm viennoiserie paired with a spiced jaggery cortado.',
    price: 390,
    image: CAFE_IMAGES.patio,
    imageAlt: 'Garden veranda table with ceramic latte cup and flaky croissant',
    objectPosition: '50% 62%',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    src: CAFE_IMAGES.hero,
    alt: 'Main coffee bar and sunlit teak dining room at Veranda Roasters',
    caption: 'Morning light across our main teakwood espresso bar on 12th Main.',
    spot: 'Main Roastery Hall',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'gal-2',
    src: CAFE_IMAGES.patio,
    alt: 'Cozy rattan chairs and marble bistro table on the garden veranda',
    caption: 'Dappled shade in the ivy-lined courtyard corner.',
    spot: 'Garden Veranda',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gal-3',
    src: CAFE_IMAGES.espresso,
    alt: 'Velvet flat white beside glass V60 pour-over carafe',
    caption: 'Dialed-in daily: espresso texture meets slow-poured clarity.',
    spot: 'Brew Bar',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-4',
    src: CAFE_IMAGES.coldDrinks,
    alt: 'Iced espresso tonic, cold brew latte, and matcha in crystal glassware',
    caption: 'Afternoon flights from the cold brew bar.',
    spot: 'Cold Bar',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-5',
    src: CAFE_IMAGES.desserts,
    alt: 'Croissant, Basque cheesecake, and dark chocolate tart spread',
    caption: 'Fresh out of the deck oven before 7:30 AM.',
    spot: 'Bakehouse Counter',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-6',
    src: CAFE_IMAGES.savoryPlates,
    alt: 'Brunch spread with sourdough toast, focaccia panini, and wedges',
    caption: 'Weekend brunch spreads built for unhurried catch-ups.',
    spot: 'Kitchen Table',
    aspectClass: 'aspect-[4/3]',
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    author: 'Ananya Deshmukh',
    role: 'Architect · Indiranagar',
    rating: 5,
    quote:
      'Easily my favorite morning work spot in Bengaluru. The Balmaadi V60 is clean and sweet without needing sugar, and the garden veranda stays breezy even at noon.',
    orderedItem: 'Single-Estate V60 Pour Over',
  },
  {
    id: 'rev-2',
    author: 'Rohan Kulkarni',
    role: 'Product Designer · Domlur',
    rating: 5,
    quote:
      'Came in for a quick coffee and stayed two hours for the Basque cheesecake and pesto focaccia. Warm staff, calm playlist, and zero rushed tables.',
    orderedItem: 'Basque Burnt Cheesecake',
  },
  {
    id: 'rev-3',
    author: 'Meera Sundaram',
    role: 'Food Writer · Koramangala',
    rating: 5,
    quote:
      'Their Nagpur Orange Espresso Tonic has the balance most cafes miss—bright citrus oil up front and chocolatey Chikmagalur espresso on the finish.',
    orderedItem: 'Nagpur Orange Espresso Tonic',
  },
];

export const OPENING_HOURS: CafeHoursRow[] = [
  { days: 'Monday – Thursday', hours: '7:30 AM – 9:30 PM' },
  { days: 'Friday', hours: '7:30 AM – 10:30 PM' },
  { days: 'Saturday – Sunday', hours: '7:00 AM – 10:30 PM' },
];
