export type ThemeId = "walnut" | "midnight" | "teal" | "saffron";

export interface CafeTheme {
  id: ThemeId;
  name: string;
  swatchPrimary: string;
  swatchAccent: string;
  swatchCanvas: string;
}

export interface MenuItem {
  id: string;
  marathiName: string;
  englishNote?: string;
  price: string;
  originalPrice?: string;
  highlight?: string;
  groupStart?: boolean;
}

export interface MenuCategory {
  id: string;
  tabLabel: string;
  heading: string;
  subtitle?: string;
  items: MenuItem[];
  notice?: string;
  isCombo?: boolean;
  cardImage?: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
}

export interface VideoReel {
  id: string;
  title: string;
  caption: string;
  category: string;
  src: string;
  poster: string;
}

export interface HoursRow {
  day: string;
  dayIndex: number;
  hours: string;
  note?: string;
  isSpecial?: boolean;
}

export const CAFE_THEMES: CafeTheme[] = [
  {
    id: "walnut",
    name: "Walnut Cream",
    swatchPrimary: "#704B32",
    swatchAccent: "#E65B32",
    swatchCanvas: "#F6F0E6",
  },
  {
    id: "midnight",
    name: "Midnight Espresso",
    swatchPrimary: "#D5A34C",
    swatchAccent: "#E8763F",
    swatchCanvas: "#181210",
  },
  {
    id: "teal",
    name: "Teal Lounge",
    swatchPrimary: "#0E4D5C",
    swatchAccent: "#E05A2B",
    swatchCanvas: "#ECF6F7",
  },
  {
    id: "saffron",
    name: "Royal Saffron",
    swatchPrimary: "#5B2B1B",
    swatchAccent: "#DF5A20",
    swatchCanvas: "#FCF5E8",
  },
];

export const CAFE_INFO = {
  name: "MB's Cafe",
  marathiName: "कॅफे",
  city: "Chakan",
  area: "Manik Chowk, Chakan",
  tagline: "Good Food. Great Moments.",
  heroDescription:
    "Your favourite place to enjoy delicious food, great company and memorable moments.",
  aboutHeading: "More Than a Café. A Place to Connect.",
  aboutDescription:
    "Built around warm walnut wood, cream walls, turquoise seating, and glowing arches in Manik Chowk, Chakan.",
  address:
    "Shop No. 06, Aditya Vardhan Heights, Manik Chowk, Chakan, Maharashtra 410501, India.",
  shortAddress: "Shop No. 06, Aditya Vardhan Heights, Manik Chowk, Chakan 410501",
  phoneDisplay: "+91 9322623620",
  phoneHref: "tel:+919322623620",
  whatsappBase: "https://wa.me/919322623620",
  instagramHandle: "@cafe_in_chakan__mbs",
  instagramUrl: "https://www.instagram.com/cafe_in_chakan__mbs/",
  mapsUrl: "https://maps.app.goo.gl/DSBD45Z9ybSNRDu87?g_st=aw",
} as const;

export const CAFE_IMAGES = {
  logo: "/assets/cafe/logo.jpg",
  heroInterior: "/assets/cafe/arches_seating_2.jpg",
  realInterior: "/assets/cafe/interior_corridor.jpg",
  interiorTables: "/assets/cafe/interior_tables.jpg",
  signCounter: "/assets/cafe/sign_counter.jpg",
  foodWall: "/assets/cafe/food_wall.jpg",
  exteriorSign: "/assets/cafe/exterior_sign.jpg",
  archesSeating1: "/assets/cafe/arches_seating_1.jpg",
  pizzaPaddles: "/assets/cafe/pizza_paddles.jpg",
  pizzaBox: "/assets/cafe/pizza_box.jpg",
  tableFeast: "/assets/cafe/table_feast.jpg",
  birthdayRoundArch: "/assets/cafe/birthday_round_arch.jpg",
  birthdayBwArch: "/assets/cafe/birthday_bw_arch.jpg",
  pizzaCoffeeTable: "/assets/cafe/pizza_coffee_table.jpg",
  sandwichesFries: "/assets/cafe/sandwiches_fries.jpg",
  coldCoffeeDuo: "/assets/cafe/cold_coffee_duo.jpg",
  menuPizza: "/assets/cafe/menu_pizza.jpg",
  menuFood: "/assets/cafe/menu_food.jpg",
  menuDrinks1: "/assets/cafe/menu_drinks_1.jpg",
  menuDrinks2: "/assets/cafe/menu_drinks_2.jpg",
  menuHalfPavbhaji: "/assets/cafe/menu_half_pavbhaji.jpg",
  menuBurgerSandwich: "/assets/cafe/menu_burger_sandwich.jpg",
} as const;

export const MARQUEE_HIGHLIGHTS = [
  "Fresh 8-Inch Pizzas",
  "Thick Cold Coffee",
  "Half-Half Pizzas",
  "Kurkure & Fry Momos",
  "Special Butter Pav Bhaji",
  "Live Birthday Celebrations",
  "Combo Offers from ₹309",
  "Manik Chowk, Chakan",
] as const;

export const VIDEO_REELS: VideoReel[] = [
  {
    id: "reel-walkthrough",
    title: "Grand Exterior & Walkthrough",
    caption: "Step through the doors of MB's Cafe at Aditya Vardhan Heights, Manik Chowk.",
    category: "Ambience",
    src: "/assets/aistudio/mb_cafe_3_e4babfc3.mp4",
    poster: "/assets/cafe/posters/reel_3.jpg",
  },
  {
    id: "reel-fries",
    title: "Crispy Fries Live Kitchen",
    caption: "Golden, freshly fried peri peri and salted fries plated hot to order.",
    category: "Kitchen",
    src: "/assets/aistudio/mb_cafe_5_3b525c50.mp4",
    poster: "/assets/cafe/posters/reel_5.jpg",
  },
  {
    id: "reel-guests",
    title: "Happy Moments & Friends",
    caption: "Evening catch-ups, cold coffee, burgers, and laughs with Chakan's crowd.",
    category: "Community",
    src: "/assets/aistudio/mb_cafe_4_0898775a.mp4",
    poster: "/assets/cafe/posters/reel_4.jpg",
  },
  {
    id: "reel-tour",
    title: "Inside the Seating & Decor",
    caption: "Warm walnut slats, glowing neon mirror, wall planters, and birthday backdrops.",
    category: "Interior",
    src: "/assets/aistudio/mb_cafe_2_0979546c.mp4",
    poster: "/assets/cafe/posters/reel_2.jpg",
  },
  {
    id: "reel-arches",
    title: "Glowing Arches & Logo Wall",
    caption: "A quick look at our signature arched walls, hanging greenery, and rose mirror.",
    category: "Interior",
    src: "/assets/aistudio/mb_cafe_1__21a6d30f.mp4",
    poster: "/assets/cafe/posters/reel_1.jpg",
  },
  {
    id: "reel-couple-bday",
    title: "Surprise Birthday Celebration",
    caption: "Blindfold entrance, neon Happy Birthday arch, and sparkler cake moment.",
    category: "Celebrations",
    src: "/assets/aistudio/mb_cafe_6_11b4447a.mp4",
    poster: "/assets/cafe/posters/reel_6.jpg",
  },
  {
    id: "reel-kids-bday",
    title: "Kids Birthday Magic",
    caption: "Joyful family surprise setups with glowing lights and custom balloon rings.",
    category: "Celebrations",
    src: "/assets/aistudio/mb_cafe_7_ac6c9f23.mp4",
    poster: "/assets/cafe/posters/reel_7.jpg",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "pizza-paddles",
    src: CAFE_IMAGES.pizzaPaddles,
    alt: "Freshly baked paneer and jalapeno pizzas at MB's Cafe",
    caption: "Freshly baked 8-inch paneer & jalapeño pizzas served hot on wooden paddles.",
    category: "Kitchen",
  },
  {
    id: "cold-coffee-duo",
    src: CAFE_IMAGES.coldCoffeeDuo,
    alt: "Two signature whipped cream cold coffees on MB's Cafe menu",
    caption: "Signature tall cold coffees topped with whipped cream and chocolate drizzle.",
    category: "Beverages",
  },
  {
    id: "table-feast",
    src: CAFE_IMAGES.tableFeast,
    alt: "Full group feast table with momos, fries, grill sandwiches, and pizza",
    caption: "Group table spread with momos, peri peri fries, grill sandwiches, and pizza.",
    category: "Feast",
  },
  {
    id: "birthday-round-arch",
    src: CAFE_IMAGES.birthdayRoundArch,
    alt: "Neon Happy Birthday round balloon arch setup at MB's Cafe",
    caption: "Custom glowing Happy Birthday balloon ring ready for surprise parties.",
    category: "Celebrations",
  },
  {
    id: "sandwiches-fries",
    src: CAFE_IMAGES.sandwichesFries,
    alt: "Grilled sandwiches and cheesy loaded fries platters",
    caption: "Crisp grilled sandwiches served alongside loaded cheesy fries.",
    category: "Snacks",
  },
  {
    id: "pizza-coffee-table",
    src: CAFE_IMAGES.pizzaCoffeeTable,
    alt: "Fresh pizzas and chilled cold coffees on patterned cafe table",
    caption: "Hot cheesy pizzas paired with chilled thick cold coffees.",
    category: "Signature",
  },
  {
    id: "birthday-bw-arch",
    src: CAFE_IMAGES.birthdayBwArch,
    alt: "Black and white fairy-light birthday balloon backdrop",
    caption: "Elegant black-and-white bow balloon setup with warm fairy lights.",
    category: "Celebrations",
  },
  {
    id: "pizza-box",
    src: CAFE_IMAGES.pizzaBox,
    alt: "Cheesy olive and corn pizza fresh in takeaway box",
    caption: "Loaded cheesy olive and golden corn pizza packed fresh to go.",
    category: "Takeaway",
  },
  {
    id: "interior-tables",
    src: CAFE_IMAGES.interiorTables,
    alt: "Cozy turquoise chairs and patterned tables inside MB's Cafe",
    caption: "Patterned cafe tables, turquoise seating, and warm pendant lamps.",
    category: "Ambience",
  },
  {
    id: "arches-seating-1",
    src: CAFE_IMAGES.archesSeating1,
    alt: "Illuminated wall arch and orange-turquoise booth seating",
    caption: "Signature glowing arch wall beside plush turquoise and orange seating.",
    category: "Ambience",
  },
  {
    id: "food-wall",
    src: CAFE_IMAGES.foodWall,
    alt: "MB's Cafe storefront backlit food display panels",
    caption: "Our storefront menu gallery — burgers, mocktails, sandwiches, pav bhaji & fries.",
    category: "Storefront",
  },
  {
    id: "exterior-sign",
    src: CAFE_IMAGES.exteriorSign,
    alt: "MB's Cafe exterior signboard with balloon entrance arch",
    caption: "Find us at Aditya Vardhan Heights, Manik Chowk, Chakan.",
    category: "Exterior",
  },
];

export const MENU_CARD_PHOTOS: GalleryItem[] = [
  {
    id: "card-drinks-1",
    src: CAFE_IMAGES.menuDrinks1,
    alt: "Official Drink Menu — Cold Coffee, Hot Coffee, Tea & Mocktails",
    caption: "Official Drink Menu: Cold Coffee, Hot Coffee, Green Tea & Mocktails.",
    category: "Menu Card",
  },
  {
    id: "card-drinks-2",
    src: CAFE_IMAGES.menuDrinks2,
    alt: "Official Drink Menu — Milkshakes, Mastani & Combo Offers",
    caption: "Official Menu: Milkshakes, Pune-style Mastani & Special Combos.",
    category: "Menu Card",
  },
  {
    id: "card-food",
    src: CAFE_IMAGES.menuFood,
    alt: "Official Food Menu — French Fries & Momos",
    caption: "Official Food Menu: French Fries, Kurkure Momos & Fry Momos.",
    category: "Menu Card",
  },
  {
    id: "card-pizza",
    src: CAFE_IMAGES.menuPizza,
    alt: "Official 8-inch Pizza Menu",
    caption: "Official Pizza Menu (8-inch, Extra Cheese +₹40).",
    category: "Menu Card",
  },
  {
    id: "card-half-pav",
    src: CAFE_IMAGES.menuHalfPavbhaji,
    alt: "Official Half-Half Pizza & Special Pav Bhaji Menu",
    caption: "Half-Half Pizzas (8-inch) & Special Pav Bhaji Menu.",
    category: "Menu Card",
  },
  {
    id: "card-burger-sandwich",
    src: CAFE_IMAGES.menuBurgerSandwich,
    alt: "Official Burger & Grill Sandwich Menu",
    caption: "Official Burger & 3-Bread Grill Sandwich Menu.",
    category: "Menu Card",
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "coffee",
    tabLabel: "Cold/Hot Coffee & Tea",
    heading: "Cold Coffee, Hot Coffee & Tea",
    subtitle: "House brews poured cold and thick or freshly steamed.",
    cardImage: CAFE_IMAGES.menuDrinks1,
    items: [
      { id: "c1", marathiName: "थिक कोल्ड कॉफी", englishNote: "Thick Cold Coffee", price: "₹60" },
      { id: "c2", marathiName: "क्रश कोल्ड कॉफी", englishNote: "Crush Cold Coffee", price: "₹80" },
      { id: "c3", marathiName: "आईस्क्रिम कोल्ड कॉफी", englishNote: "Ice Cream Cold Coffee", price: "₹80" },
      { id: "c4", marathiName: "कीटकॅट कोल्ड कॉफी", englishNote: "KitKat Cold Coffee", price: "₹100" },
      {
        id: "c5",
        marathiName: "क्लासिक हॉट कॉफ़ी",
        englishNote: "Classic Hot Coffee",
        price: "₹30",
        groupStart: true,
      },
      { id: "c6", marathiName: "स्ट्राँग हॉट कॉफ़ी", englishNote: "Strong Hot Coffee", price: "₹30" },
      { id: "c7", marathiName: "ब्लॅक हॉट कॉफ़ी", englishNote: "Black Hot Coffee", price: "₹20" },
      { id: "c8", marathiName: "ग्रीन टी", englishNote: "Green Tea", price: "₹35" },
    ],
  },
  {
    id: "mocktails",
    tabLabel: "Mocktails & Mastani",
    heading: "Mocktails, Milkshakes & Mastani",
    subtitle: "Refreshing coolers, thick shakes & rich mastani.",
    cardImage: CAFE_IMAGES.menuDrinks2,
    items: [
      { id: "mk1", marathiName: "ब्लु कुराकाओ मॉकटेल", englishNote: "Blue Curacao Mocktail", price: "₹90" },
      { id: "mk2", marathiName: "मोजितो मॉकटेल", englishNote: "Mojito Mocktail", price: "₹90" },
      { id: "mk3", marathiName: "ग्रीन ॲपल मॉकटेल", englishNote: "Green Apple Mocktail", price: "₹90" },
      { id: "mk4", marathiName: "वॉटरमेलन कूलर्स", englishNote: "Watermelon Coolers", price: "₹90" },
      { id: "mk5", marathiName: "स्पायसी पेरू", englishNote: "Spicy Peru", price: "₹90" },
      {
        id: "ms1",
        marathiName: "मँगो / बटर स्कॉच / चॉकलेट / व्हॅनिला / स्ट्रॉबेरी मिल्कशेक",
        englishNote: "Mango / Butterscotch / Chocolate / Vanilla / Strawberry Milkshake",
        price: "₹90",
        groupStart: true,
      },
      { id: "ms2", marathiName: "ओरिओ मिल्कशेक", englishNote: "Oreo Milkshake", price: "₹100" },
      {
        id: "mt1",
        marathiName: "मँगो / बटर स्कॉच / चॉकलेट / व्हॅनिला / स्ट्रॉबेरी / पिस्ता मस्तानी",
        englishNote: "Mango / Butterscotch / Chocolate / Vanilla / Strawberry / Pista Mastani",
        price: "₹120",
        groupStart: true,
      },
    ],
  },
  {
    id: "fries",
    tabLabel: "Fries & Momos",
    heading: "French Fries & Momos",
    subtitle: "With Cheese +₹35",
    cardImage: CAFE_IMAGES.menuFood,
    items: [
      { id: "f1", marathiName: "फ्राइज बाऊल", englishNote: "Loaded Fries Bowl", price: "₹140" },
      { id: "f2", marathiName: "पेरीपेरी फ्रेंच फ्राइज", englishNote: "Peri Peri French Fries", price: "₹100" },
      { id: "f3", marathiName: "चाट फ्रेंच फ्राइज", englishNote: "Chat French Fries", price: "₹100" },
      { id: "f4", marathiName: "सॉल्टेड फ्रेंच फ्राइज", englishNote: "Salted French Fries", price: "₹90" },
      {
        id: "mo1",
        marathiName: "पनीर कुरकुरे मोमो (Fry)",
        englishNote: "Crispy Paneer Kurkure Momos",
        price: "₹130",
        groupStart: true,
        highlight: "Kurkure",
      },
      {
        id: "mo2",
        marathiName: "व्हेज कुरकुरे मोमो (Fry)",
        englishNote: "Crispy Veg Kurkure Momos",
        price: "₹110",
        highlight: "Kurkure",
      },
      { id: "mo3", marathiName: "पनीर मोमो (Fry)", englishNote: "Fried Paneer Momos", price: "₹120" },
      { id: "mo4", marathiName: "व्हेज मोमो (Fry)", englishNote: "Fried Veg Momos", price: "₹100" },
    ],
  },
  {
    id: "pizza",
    tabLabel: 'Pizza (8")',
    heading: "Pizza (8 inch)",
    subtitle: "Extra Cheese +₹40 · Baked Fresh",
    cardImage: CAFE_IMAGES.menuPizza,
    items: [
      {
        id: "p1",
        marathiName: "व्हेजी चीज़ी पिझ्झा",
        englishNote: "Full of mozzarella + liquid cheese & all veggies",
        price: "₹250",
        highlight: "Best Seller",
      },
      {
        id: "p2",
        marathiName: "पनीर पेरी पेरी पिझ्झा (spicy)",
        englishNote: "Peri peri sauce, mozzarella, paneer, onion, capsicum, jalapeño",
        price: "₹230",
        highlight: "Spicy",
      },
      {
        id: "p3",
        marathiName: "पनीर तंदूरी पिझ्झा (smoky)",
        englishNote: "Tandoori sauce, mozzarella, paneer, onion, capsicum, olive",
        price: "₹230",
        highlight: "Smoky",
      },
      {
        id: "p4",
        marathiName: "पनीर मखनी पिझ्झा",
        englishNote: "Makhani sauce, mozzarella, paneer, onion, capsicum",
        price: "₹230",
      },
      {
        id: "p5",
        marathiName: "व्हेजी पॅराडाइज पिझ्झा",
        englishNote: "Plain sauce, mozzarella, tomato, onion, capsicum, corn, olive",
        price: "₹230",
      },
      {
        id: "p6",
        marathiName: "मेक्सिकन स्पाइसी पिझ्झा",
        englishNote: "Classic pizza, peri peri sauce, mozzarella, jalapeño, onion, capsicum",
        price: "₹200",
      },
      {
        id: "p7",
        marathiName: "अमेरिकन कॉर्न पिझ्झा",
        englishNote: "Plain sauce, mozzarella, American corn, olive",
        price: "₹190",
      },
      {
        id: "p8",
        marathiName: "फार्महाऊस पिझ्झा",
        englishNote: "Plain sauce, mozzarella, tomato, onion, capsicum",
        price: "₹170",
      },
      {
        id: "p9",
        marathiName: "फ्रेश वेजीज पिझ्झा",
        englishNote: "Plain sauce, mozzarella, onion, capsicum",
        price: "₹150",
      },
      {
        id: "p10",
        marathiName: "प्लेन मार्गरीटा पिझ्झा",
        englishNote: "Plain sauce with mozzarella",
        price: "₹130",
      },
    ],
  },
  {
    id: "halfhalf",
    tabLabel: "Half-Half Pizza",
    heading: "Half-Half Pizza (8 inch)",
    subtitle: "अर्धा तुझा + अर्धा माझा = आपल्या दोघांचा पिझ्झा · Extra Cheese +₹40",
    cardImage: CAFE_IMAGES.menuHalfPavbhaji,
    items: [
      {
        id: "hh1",
        marathiName: "हाफ पनीर + हाफ पॅराडाइज पिझ्झा",
        englishNote: "Combo of paneer pizza and veggies paradise pizza",
        price: "₹220",
      },
      {
        id: "hh2",
        marathiName: "हाफ पनीर + हाफ कॉर्न पिझ्झा",
        englishNote: "Combo of paneer pizza and American corn pizza",
        price: "₹210",
      },
      {
        id: "hh3",
        marathiName: "हाफ पनीर + हाफ मार्गरीटा पिझ्झा",
        englishNote: "Combo of paneer pizza and margherita pizza",
        price: "₹190",
      },
      {
        id: "hh4",
        marathiName: "हाफ पॅराडाइज + हाफ मार्गरीटा पिझ्झा",
        englishNote: "Combo of veggies paradise & margherita pizza",
        price: "₹180",
      },
      {
        id: "hh5",
        marathiName: "हाफ कॉर्न + हाफ मार्गरीटा पिझ्झा",
        englishNote: "Combo of American corn & margherita pizza",
        price: "₹170",
      },
    ],
  },
  {
    id: "pavbhaji",
    tabLabel: "Special Pav Bhaji",
    heading: "Special Pav Bhaji",
    subtitle: "With Cheese +₹35 · Extra Pav ₹07",
    cardImage: CAFE_IMAGES.menuHalfPavbhaji,
    items: [
      {
        id: "pb1",
        marathiName: "बटर पावभाजी",
        englishNote: "Butter Pav Bhaji served hot with soft buttered pav",
        price: "₹100",
      },
      {
        id: "pb2",
        marathiName: "पनीर भुर्जी पावभाजी",
        englishNote: "Rich masala pav bhaji topped with spiced paneer bhurji",
        price: "₹120",
        highlight: "Special",
      },
    ],
  },
  {
    id: "burgers",
    tabLabel: "Burgers",
    heading: "Burgers",
    subtitle: "With Cheese +₹35",
    cardImage: CAFE_IMAGES.menuBurgerSandwich,
    items: [
      {
        id: "b1",
        marathiName: "डबल प्याटी चीज बर्गर",
        englishNote: "Double tikki and cheese salad",
        price: "₹140",
      },
      {
        id: "b2",
        marathiName: "पनीर क्लासिक बर्गर",
        englishNote: "Classy paneer with sauce and salad",
        price: "₹110",
      },
      {
        id: "b3",
        marathiName: "मॅक स्पाइसी बर्गर",
        englishNote: "Spicy patty and salad with spicy sauces",
        price: "₹110",
      },
      {
        id: "b4",
        marathiName: "कॉर्न बर्गर",
        englishNote: "Corn with salad and sauces",
        price: "₹100",
      },
      {
        id: "b5",
        marathiName: "मिक्स वेज बर्गर",
        englishNote: "Regular patty mix veg burger",
        price: "₹90",
      },
    ],
  },
  {
    id: "sandwiches",
    tabLabel: "Grill Sandwiches",
    heading: "Grill Sandwiches (3 Bread)",
    subtitle: "With Cheese +₹35",
    cardImage: CAFE_IMAGES.menuBurgerSandwich,
    items: [
      {
        id: "s1",
        marathiName: "मिक्स वेज सॅण्डवीच",
        englishNote: "Mix veg patty, veggies, chutney, mayo",
        price: "₹140",
      },
      {
        id: "s2",
        marathiName: "पनीर तंदूरी ग्रील सॅण्डवीच",
        englishNote: "Tandoori sauce, paneer, veggies",
        price: "₹100",
      },
      {
        id: "s3",
        marathiName: "क्लब ग्रील सॅण्डवीच",
        englishNote: "Veggies, chutney, mayo",
        price: "₹90",
      },
      {
        id: "s4",
        marathiName: "स्पाइसी क्लब सॅण्डवीच",
        englishNote: "Veggies, spicy chutney, spicy mayo",
        price: "₹100",
      },
      {
        id: "s5",
        marathiName: "कॉर्न सॅण्डवीच",
        englishNote: "Veggies, corn, chutney, special mayo",
        price: "₹90",
      },
      {
        id: "s6",
        marathiName: "चॉकलेट ग्रील सॅण्डवीच",
        englishNote: "Both layers full of melted chocolate",
        price: "₹110",
      },
    ],
  },
  {
    id: "combos",
    tabLabel: "Combo Offers",
    heading: "Special Combo Offers",
    subtitle: "Save big with curated combos for friends and couples.",
    cardImage: CAFE_IMAGES.menuDrinks2,
    isCombo: true,
    items: [
      {
        id: "co1",
        marathiName: "कॉम्बो 1: 1 व्हेजी चीज पिझ्झा + 1 स्पायसी फ्राईज + 2 कोल्ड कॉफी",
        englishNote: "Veggie Cheese Pizza + Spicy Fries + 2 Cold Coffees",
        originalPrice: "₹470",
        price: "₹419/-",
      },
      {
        id: "co2",
        marathiName: "कॉम्बो 2: 1 फार्महाऊस पिझ्झा + 1 मिक्स व्हेज क्रिस्पी बर्गर + 1 चाट फ्राईज",
        englishNote: "Farmhouse Pizza + Mix Veg Crispy Burger + Chat Fries",
        originalPrice: "₹360",
        price: "₹309/-",
      },
      {
        id: "co3",
        marathiName: "कॉम्बो 3: 2 मिक्स व्हेज क्रिस्पी बर्गर + 1 स्पायसी फ्राईज + 2 कोल्ड कॉफी",
        englishNote: "2 Mix Veg Crispy Burgers + Spicy Fries + 2 Cold Coffees",
        originalPrice: "₹400",
        price: "₹349/-",
      },
      {
        id: "co4",
        marathiName: "कॉम्बो 4: 1 मिक्स वेज सॅण्डवीच + 1 पेरी पेरी फ्राईज + 2 मॉकटेल",
        englishNote: "Mix Veg Sandwich + Peri Peri Fries + 2 Mocktails",
        originalPrice: "₹430",
        price: "₹369/-",
      },
    ],
  },
];

export const OPENING_HOURS: HoursRow[] = [
  { day: "Sunday", dayIndex: 0, hours: "10:00 AM – 10:30 PM" },
  { day: "Monday", dayIndex: 1, hours: "10:00 AM – 10:30 PM" },
  { day: "Tuesday", dayIndex: 2, hours: "10:00 AM – 10:30 PM" },
  { day: "Wednesday", dayIndex: 3, hours: "10:00 AM – 10:30 PM" },
  {
    day: "Thursday",
    dayIndex: 4,
    hours: "3:00 PM – 10:30 PM",
    note: "Opens 3 PM",
    isSpecial: true,
  },
  { day: "Friday", dayIndex: 5, hours: "10:00 AM – 10:30 PM" },
  { day: "Saturday", dayIndex: 6, hours: "10:00 AM – 10:30 PM" },
];

export const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#menu", label: "Menu" },
  { href: "#reels", label: "Live Reels" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
] as const;

export const MOBILE_NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#menu", label: "Menu" },
  { href: "#reels", label: "Live Reels" },
  { href: "#gallery", label: "Gallery" },
  { href: "#celebrations", label: "Celebrations" },
  { href: "#contact", label: "Contact" },
] as const;

export function buildWhatsAppUrl(message: string): string {
  return `${CAFE_INFO.whatsappBase}?text=${encodeURIComponent(message)}`;
}
