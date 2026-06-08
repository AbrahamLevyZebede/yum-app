export type Restaurant = {
  id: string;
  name: string;
  cuisine: string[];
  rating: number;
  reviews: number;
  deliveryTime: number;
  distance: string;
  priceLevel: string;
  cashback: boolean;
  address: string;
  hours: string;
  deliveryFee: number;
  image: string;
  menu: MenuItem[];
};

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  popular?: boolean;
};

export const restaurants: Restaurant[] = [
  {
    id: "costa-del-sabor",
    name: "Costa del Sabor",
    cuisine: ["Panamanian", "Seafood"],
    rating: 4.7,
    reviews: 1240,
    deliveryTime: 30,
    distance: "2.1 km",
    priceLevel: "$$",
    cashback: true,
    address: "Avenida Balboa, Panamá",
    hours: "11:00 AM – 10:00 PM",
    deliveryFee: 2.50,
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    menu: [
      { id: "cev-mixto", name: "Ceviche Mixto", description: "Fresh seafood, citrus, and house seasoning.", price: 11.50, image: "https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?w=400&q=80", popular: true },
      { id: "arroz-mar", name: "Arroz con Mariscos", description: "Rice with mixed seafood in tomato sauce.", price: 13.75, image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&q=80", popular: true },
      { id: "patacones", name: "Patacones con Guacamole", description: "Crispy fried plantains with fresh guacamole.", price: 6.50, image: "https://images.unsplash.com/photo-1548940740-204726a19be3?w=400&q=80" },
      { id: "sancocho", name: "Sancocho de Gallina", description: "Traditional Panamanian chicken soup.", price: 9.00, image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=400&q=80" },
      { id: "seabass", name: "Grilled Sea Bass", description: "Fresh sea bass with herbs, lemon, and rice.", price: 16.50, image: "https://images.unsplash.com/photo-1519984388953-d2406bc725e1?w=400&q=80" },
    ],
  },
  {
    id: "la-plaza-pizza",
    name: "La Plaza Pizza",
    cuisine: ["Pizza", "Italian"],
    rating: 4.5,
    reviews: 980,
    deliveryTime: 25,
    distance: "1.4 km",
    priceLevel: "$$",
    cashback: true,
    address: "Calle 50, San Francisco, Panamá",
    hours: "12:00 PM – 11:00 PM",
    deliveryFee: 1.99,
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80",
    menu: [
      { id: "pizza-marg", name: "Margherita", description: "Tomato, fresh mozzarella, basil.", price: 12.00, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80", popular: true },
      { id: "pizza-pep", name: "Pepperoni", description: "Double pepperoni, mozzarella, tomato sauce.", price: 14.00, image: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=400&q=80", popular: true },
      { id: "pasta-carb", name: "Pasta Carbonara", description: "Spaghetti, pancetta, egg, parmesan.", price: 11.50, image: "https://images.unsplash.com/photo-1608756687911-aa1599ab3bd9?w=400&q=80" },
      { id: "tiramisu", name: "Tiramisú", description: "Classic Italian dessert with espresso.", price: 6.00, image: "https://images.unsplash.com/photo-1542124937-31d3d59f1dfc?w=400&q=80" },
    ],
  },
  {
    id: "el-mercado-grill",
    name: "El Mercado Grill",
    cuisine: ["Grill", "Burgers"],
    rating: 4.6,
    reviews: 870,
    deliveryTime: 35,
    distance: "3.0 km",
    priceLevel: "$$",
    cashback: true,
    address: "Vía Argentina, El Cangrejo, Panamá",
    hours: "11:00 AM – 11:00 PM",
    deliveryFee: 2.99,
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    menu: [
      { id: "smash-burg", name: "Smash Burger", description: "Double smash patty, cheddar, caramelized onions.", price: 13.50, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80", popular: true },
      { id: "ribs", name: "BBQ Ribs", description: "Half rack pork ribs, house BBQ sauce.", price: 18.00, image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80", popular: true },
      { id: "nachos", name: "Nachos Supreme", description: "Tortilla chips, jalapeños, cheese, sour cream.", price: 9.00, image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=400&q=80" },
    ],
  },
  {
    id: "sushi-panama",
    name: "Sushi Panamá",
    cuisine: ["Sushi", "Japanese"],
    rating: 4.8,
    reviews: 1540,
    deliveryTime: 40,
    distance: "2.8 km",
    priceLevel: "$$$",
    cashback: true,
    address: "Punta Pacífica, Panamá",
    hours: "12:00 PM – 10:30 PM",
    deliveryFee: 3.50,
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&q=80",
    menu: [
      { id: "salmon-roll", name: "Salmon Roll (8 pcs)", description: "Fresh salmon, avocado, cream cheese.", price: 14.00, image: "https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=400&q=80", popular: true },
      { id: "tuna-sashimi", name: "Tuna Sashimi", description: "6 pieces premium bluefin tuna.", price: 16.00, image: "https://images.unsplash.com/photo-1655342132124-fe9cb88f5a8c?w=400&q=80", popular: true },
      { id: "edamame", name: "Edamame", description: "Steamed salted soybeans.", price: 5.00, image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&q=80" },
    ],
  },
  {
    id: "cafe-unido",
    name: "Café Unido",
    cuisine: ["Coffee", "Breakfast"],
    rating: 4.4,
    reviews: 620,
    deliveryTime: 20,
    distance: "0.8 km",
    priceLevel: "$",
    cashback: false,
    address: "Casco Viejo, Panamá",
    hours: "7:00 AM – 6:00 PM",
    deliveryFee: 1.49,
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&q=80",
    menu: [
      { id: "flat-white", name: "Flat White", description: "Double espresso with steamed milk.", price: 4.50, image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80", popular: true },
      { id: "avocado-toast", name: "Avocado Toast", description: "Sourdough, avocado, poached egg, chili flakes.", price: 8.50, image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c820?w=400&q=80", popular: true },
      { id: "granola-bowl", name: "Granola Bowl", description: "Greek yogurt, house granola, seasonal fruits.", price: 7.00, image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=400&q=80" },
    ],
  },
  {
    id: "el-trapiche",
    name: "El Trapiche",
    cuisine: ["Panamanian", "Traditional"],
    rating: 4.6,
    reviews: 1100,
    deliveryTime: 35,
    distance: "1.9 km",
    priceLevel: "$",
    cashback: true,
    address: "Vía Argentina, Panamá",
    hours: "7:00 AM – 10:00 PM",
    deliveryFee: 2.00,
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80",
    menu: [
      { id: "ropa-vieja", name: "Ropa Vieja", description: "Shredded beef in tomato sauce, rice and beans.", price: 10.50, image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80", popular: true },
      { id: "tamales", name: "Tamales Panameños", description: "Corn masa stuffed with chicken and olives.", price: 8.00, image: "https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?w=400&q=80", popular: true },
      { id: "chicha-maiz", name: "Chicha de Maíz", description: "Traditional Panamanian corn drink.", price: 3.00, image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&q=80" },
    ],
  },
  {
    id: "tantalo",
    name: "Tántalo Kitchen",
    cuisine: ["Fusion", "Bar"],
    rating: 4.7,
    reviews: 890,
    deliveryTime: 45,
    distance: "2.3 km",
    priceLevel: "$$$",
    cashback: true,
    address: "Casco Viejo, Panamá",
    hours: "6:00 PM – 12:00 AM",
    deliveryFee: 3.00,
    image: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800&q=80",
    menu: [
      { id: "tostones-foie", name: "Tostones & Foie", description: "Fried plantains with seared foie gras.", price: 19.00, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80", popular: true },
      { id: "octopus", name: "Grilled Octopus", description: "Charred octopus, chimichurri, crispy capers.", price: 22.00, image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80", popular: true },
    ],
  },
];

export const categories = ["All", "Panamanian", "Pizza", "Sushi", "Burgers", "Healthy", "Coffee", "Fusion"];

export const investmentTable = [
  { type: "Small café", customers: "800–1,200", revenue: "$20k–$35k", investment: "$2,000–$3,000", credits: "$3,500–$5,000" },
  { type: "Casual restaurant", customers: "1,500–3,000", revenue: "$40k–$70k", investment: "$4,000–$6,000", credits: "$7,000–$10,500" },
  { type: "Popular restaurant", customers: "3,000–5,000", revenue: "$80k–$120k", investment: "$8,000–$12,000", credits: "$14,000–$21,000" },
  { type: "High-end / busy", customers: "6,000+", revenue: "$150k+", investment: "$15,000–$25,000", credits: "$26,000–$44,000" },
];
