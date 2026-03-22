export type MenuCategory = "starters" | "mains" | "desserts" | "drinks";
export type DietaryTag = "V" | "GF" | "VG" | "DF";
export type ReservationStatus = "pending" | "confirmed" | "cancelled" | "no-show";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: string;
  category: MenuCategory;
  tags: DietaryTag[];
  image: string;
};

export type Reservation = {
  id: string;
  guestName: string;
  email: string;
  phone: string;
  partySize: number;
  date: string;
  time: string;
  specialRequests: string;
  status: ReservationStatus;
  table: string;
};

export const siteNavigation = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/order", label: "Order Online" },
  { href: "/reservations", label: "Reservations" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/admin", label: "Admin" },
];

export const featuredDishes = [
  {
    name: "Truffle Burrata Crostini",
    description:
      "Charred country bread, whipped burrata, black truffle honey, and crisp thyme.",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Wild Mushroom Pappardelle",
    description:
      "Hand-cut ribbons with porcini cream, rosemary butter, and parmigiano snowfall.",
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Blood Orange Tiramisu",
    description:
      "Mascarpone silk layered with espresso sponge and a bright citrus finish.",
    image:
      "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=1200&q=80",
  },
];

export const menuItems: MenuItem[] = [
  {
    id: "starter-1",
    name: "Burrata al Limone",
    description: "Creamy burrata, charred lemon, pistachio dust, basil oil.",
    price: "$18",
    category: "starters",
    tags: ["V", "GF"],
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "starter-2",
    name: "Calamari Fritti",
    description: "Light semolina crust, fennel salt, roasted garlic aioli.",
    price: "$19",
    category: "starters",
    tags: ["DF"],
    image:
      "https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "starter-3",
    name: "Tomato Confit Bruschetta",
    description: "Slow-roasted tomatoes, whipped ricotta, aged balsamic, mint.",
    price: "$16",
    category: "starters",
    tags: ["V"],
    image:
      "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "main-1",
    name: "Wild Mushroom Pappardelle",
    description: "House pappardelle, porcini cream, brown butter, fried sage.",
    price: "$29",
    category: "mains",
    tags: ["V"],
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "main-2",
    name: "Braised Short Rib Polenta",
    description: "Red wine short rib, creamy polenta, gremolata, jus.",
    price: "$36",
    category: "mains",
    tags: ["GF"],
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "main-3",
    name: "Seared Branzino",
    description: "Crisp skin fish, saffron potatoes, blistered tomatoes, capers.",
    price: "$34",
    category: "mains",
    tags: ["GF", "DF"],
    image:
      "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "dessert-1",
    name: "Blood Orange Tiramisu",
    description: "Mascarpone cream, espresso sponge, candied orange zest.",
    price: "$14",
    category: "desserts",
    tags: ["V"],
    image:
      "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "dessert-2",
    name: "Olive Oil Citrus Cake",
    description: "Moist crumb, whipped creme fraiche, candied kumquat.",
    price: "$13",
    category: "desserts",
    tags: ["V"],
    image:
      "https://images.unsplash.com/photo-1464306076886-da185f6a9d05?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "dessert-3",
    name: "Affogato al Cacao",
    description: "Vanilla gelato drowned in espresso with shaved dark chocolate.",
    price: "$11",
    category: "desserts",
    tags: ["GF", "V"],
    image:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "drink-1",
    name: "House Negroni",
    description: "Burgundy orange peel, barrel-rested gin, bitter vermouth.",
    price: "$16",
    category: "drinks",
    tags: ["GF", "VG"],
    image:
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "drink-2",
    name: "Amalfi Spritz",
    description: "Limoncello, prosecco, citrus tonic, basil blossom.",
    price: "$15",
    category: "drinks",
    tags: ["GF", "VG"],
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "drink-3",
    name: "Espresso Romano",
    description: "Dark roast espresso with lemon twist and demerara sugar.",
    price: "$7",
    category: "drinks",
    tags: ["GF", "VG", "DF"],
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80",
  },
];

export const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    alt: "Dining room with warm pendant lighting",
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80",
    alt: "Romantic table setting with wine glasses",
  },
  {
    src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80",
    alt: "Fresh pasta plated in a modern bistro style",
  },
  {
    src: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1200&q=80",
    alt: "Guests toasting over dinner",
  },
  {
    src: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1200&q=80",
    alt: "Artful plated entree with herbs",
  },
  {
    src: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80",
    alt: "Bar and dining ambiance",
  },
  {
    src: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?auto=format&fit=crop&w=1200&q=80",
    alt: "Dessert served with espresso",
  },
  {
    src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1200&q=80",
    alt: "Chef finishing a dish in warm kitchen light",
  },
];

export const reservations: Reservation[] = [
  {
    id: "RSV-1001",
    guestName: "Olivia Bennett",
    email: "olivia@example.com",
    phone: "(416) 555-0134",
    partySize: 2,
    date: "2026-03-21",
    time: "6:00 PM",
    specialRequests: "Window table if available.",
    status: "confirmed",
    table: "T12",
  },
  {
    id: "RSV-1002",
    guestName: "Mason Carter",
    email: "mason@example.com",
    phone: "(416) 555-0165",
    partySize: 4,
    date: "2026-03-21",
    time: "6:30 PM",
    specialRequests: "Celebrating an anniversary.",
    status: "confirmed",
    table: "T08",
  },
  {
    id: "RSV-1003",
    guestName: "Sophia Nguyen",
    email: "sophia@example.com",
    phone: "(416) 555-0188",
    partySize: 6,
    date: "2026-03-21",
    time: "7:15 PM",
    specialRequests: "Gluten-free options for one guest.",
    status: "pending",
    table: "T02",
  },
  {
    id: "RSV-1004",
    guestName: "Ethan Rossi",
    email: "ethan@example.com",
    phone: "(416) 555-0117",
    partySize: 3,
    date: "2026-03-21",
    time: "8:00 PM",
    specialRequests: "Running 10 minutes late.",
    status: "confirmed",
    table: "T15",
  },
  {
    id: "RSV-1005",
    guestName: "Ava Patel",
    email: "ava@example.com",
    phone: "(416) 555-0109",
    partySize: 5,
    date: "2026-03-22",
    time: "7:00 PM",
    specialRequests: "Need space for a stroller.",
    status: "pending",
    table: "T03",
  },
  {
    id: "RSV-1006",
    guestName: "Luca Moretti",
    email: "luca@example.com",
    phone: "(416) 555-0141",
    partySize: 2,
    date: "2026-03-23",
    time: "5:45 PM",
    specialRequests: "Quiet corner table.",
    status: "confirmed",
    table: "T10",
  },
  {
    id: "RSV-1007",
    guestName: "Charlotte Kim",
    email: "charlotte@example.com",
    phone: "(416) 555-0172",
    partySize: 8,
    date: "2026-03-24",
    time: "7:30 PM",
    specialRequests: "Birthday dessert presentation.",
    status: "confirmed",
    table: "Private Nook",
  },
  {
    id: "RSV-1008",
    guestName: "Noah Thompson",
    email: "noah@example.com",
    phone: "(416) 555-0190",
    partySize: 2,
    date: "2026-03-25",
    time: "8:15 PM",
    specialRequests: "No seafood allergies.",
    status: "cancelled",
    table: "T14",
  },
  {
    id: "RSV-1009",
    guestName: "Isabella Diaz",
    email: "isabella@example.com",
    phone: "(416) 555-0122",
    partySize: 4,
    date: "2026-03-26",
    time: "6:45 PM",
    specialRequests: "Vegetarian tasting suggestions.",
    status: "confirmed",
    table: "T06",
  },
  {
    id: "RSV-1010",
    guestName: "James Walker",
    email: "james@example.com",
    phone: "(416) 555-0181",
    partySize: 2,
    date: "2026-03-27",
    time: "7:45 PM",
    specialRequests: "Guest previously no-showed.",
    status: "no-show",
    table: "T09",
  },
];

export const kitchenQueue = [
  { id: "K-21", course: "Starter", table: "T08", item: "Calamari Fritti", eta: "4 min" },
  { id: "K-22", course: "Main", table: "T12", item: "Wild Mushroom Pappardelle", eta: "8 min" },
  { id: "K-23", course: "Main", table: "T02", item: "Braised Short Rib Polenta", eta: "11 min" },
  { id: "K-24", course: "Dessert", table: "T15", item: "Blood Orange Tiramisu", eta: "3 min" },
];

export const openingHours = [
  { day: "Monday", hours: "5:00 PM - 10:00 PM" },
  { day: "Tuesday", hours: "5:00 PM - 10:00 PM" },
  { day: "Wednesday", hours: "5:00 PM - 10:30 PM" },
  { day: "Thursday", hours: "5:00 PM - 10:30 PM" },
  { day: "Friday", hours: "4:30 PM - 11:30 PM" },
  { day: "Saturday", hours: "4:30 PM - 11:30 PM" },
  { day: "Sunday", hours: "4:30 PM - 9:30 PM" },
];

export const restaurantInfo = {
  name: "Casa Lucia",
  tagline: "Handmade pasta, candlelit tables, and a modern Italian rhythm.",
  story:
    "Casa Lucia is imagined as the kind of room where simmered tomatoes, espresso, brass, and velvet all belong together. The menu leans rustic but plated with restraint, built for long dinners, second bottles, and guests who want the warmth of a neighborhood trattoria with the polish of a contemporary bistro.",
  address: ["185 King Street West", "Toronto, ON M5V 1J6"],
  phone: "(416) 555-0199",
  email: "ciao@casalucia.ca",
};

export const teamMembers = [
  {
    name: "Marco Valenti",
    role: "Executive Chef & Co-founder",
    bio: "Trained in Bologna and refined over a decade in Michelin-starred kitchens across Europe, Marco brings old-world technique to Toronto with a distinctly modern palate.",
    image:
      "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Sofia Andreou",
    role: "Pastry Chef",
    bio: "Sofia spent five years at a celebrated Parisian pâtisserie before returning to North America to craft desserts that blur the line between memory and indulgence.",
    image:
      "https://images.unsplash.com/photo-1607631568010-a87245c0daf8?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "James Okafor",
    role: "Sommelier & Beverage Director",
    bio: "A WSET Level 4 diploma holder with a particular passion for natural Italian wines, James curates a list that pairs storytelling with every pour.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
  },
];

export const restaurantValues = [
  {
    title: "Seasonality First",
    description:
      "Our menu evolves with the season. If Ontario can't grow it in peak form, we'll wait until it can.",
  },
  {
    title: "Crafted, Not Assembled",
    description:
      "Every dish is made to order from scratch. Our sauces simmer for hours; our pasta is rolled fresh each morning.",
  },
  {
    title: "Hospitality as Art",
    description:
      "We believe the room, the service, and the light are as important as the food. Every detail is intentional.",
  },
  {
    title: "Community Rooted",
    description:
      "We source from local farms, hire locally, and give back to the neighbourhoods that fill our dining room.",
  },
];

export const orderItems: (MenuItem & { popular?: boolean })[] = menuItems.map(
  (item, i) => ({ ...item, popular: i % 4 === 0 })
);

export const dietaryLabels: Record<DietaryTag, string> = {
  V: "Vegetarian",
  GF: "Gluten-Free",
  VG: "Vegan",
  DF: "Dairy-Free",
};

export function getMenuByCategory(category: MenuCategory) {
  return menuItems.filter((item) => item.category === category);
}

export function getTodaysReservations() {
  return reservations.filter((reservation) => reservation.date === "2026-03-21");
}

export function getWeeklyBookingTotal() {
  return reservations.filter((reservation) =>
    [
      "2026-03-21",
      "2026-03-22",
      "2026-03-23",
      "2026-03-24",
      "2026-03-25",
      "2026-03-26",
      "2026-03-27",
    ].includes(reservation.date)
  ).length;
}
