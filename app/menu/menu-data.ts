export type MenuView = "food" | "drinks";

export type MenuPrice = {
  size: string;
  amount: string;
};

export type MenuVariation = {
  name: string;
  price: string;
};

export type MenuItem = {
  name: string;
  price?: string;
  description?: string;
  dietary?: string[];
  prices?: MenuPrice[];
  variations?: MenuVariation[];
  note?: string;
};

export type MenuSection = {
  id: string;
  view: MenuView;
  navLabel: string;
  title: string;
  items: MenuItem[];
};

export const menuSections: MenuSection[] = [
  {
    id: "lunch",
    view: "food",
    navLabel: "Lunch",
    title: "Ghada · Lunch",
    items: [
      {
        name: "Dilaila",
        price: "$19",
        dietary: ["V", "GF"],
        description: "Boring hummus, crunchy falafel (4 pc), Lebanese salata, and coriander garlic potatoes",
      },
    ],
  },
  {
    id: "mezza",
    view: "food",
    navLabel: "Mezza",
    title: "Laak Ma Chi · Mezza",
    items: [
      {
        name: "Boring Hummus",
        price: "$15",
        dietary: ["V", "GF"],
        note: "Accompanied with:",
        variations: [
          { name: "(OK) Falafel", price: "$24" },
          { name: "Big Daddy Fried Cabbage", price: "$25" },
          { name: "Hell Yeah Cauliflower", price: "$26" },
          { name: "La7meh (beef) and Tomato", price: "$26" },
        ],
      },
    ],
  },
  {
    id: "mains",
    view: "food",
    navLabel: "Mains",
    title: "Let’s get Serious · Mains",
    items: [
      {
        name: "Maro’s Favourite",
        price: "$41",
        dietary: ["GF"],
        description: "Seven-spice rice mixed with fried eggplant, pulled lamb, sautéed onions and tomatoes, served with Lebanese yogurt salad",
      },
      {
        name: "Fatteh Bohemian",
        price: "$35",
        dietary: ["V"],
        description: "Layers of warm chickpeas, crispy fried eggplant, and mint-infused yogurt, crowned with crunchy pita chips and toasted almonds",
      },
    ],
  },
  {
    id: "dessert",
    view: "food",
    navLabel: "Dessert",
    title: "Mimi · Dessert",
    items: [
      {
        name: "Ward Lazy Cake",
        price: "$17",
        description: "Cake with omani rose paste topped with halva cremeux.",
      },
    ],
  },
  {
    id: "cold-drinks",
    view: "drinks",
    navLabel: "Cold drinks",
    title: "Drinks (Cold)",
    items: [
      {
        name: "Rose Water Lemonade",
        price: "$11",
        description: "Rose syrup, lemon juice & sparkling water.",
      },
    ],
  },
  {
    id: "cocktails",
    view: "drinks",
    navLabel: "Cocktails",
    title: "Cocktails",
    items: [
      {
        name: "Wallaw",
        price: "$21",
        description: "1.5 oz Arak, simple syrup, lemon juice, soda water, egg whites, drop of rose water, garnished with anise star.",
      },
    ],
  },
  {
    id: "wine",
    view: "drinks",
    navLabel: "Wine",
    title: "Wine",
    items: [
      {
        name: "Jeune White",
        prices: [
          { size: "6 oz", amount: "$20" },
          { size: "9 oz", amount: "$27" },
          { size: "Bottle", amount: "$80" },
        ],
        description: "Chateau Musar, 2023, Bekaa Valley, Lebanon",
      },
      {
        name: "Musar Red",
        prices: [{ size: "Bottle", amount: "$160" }],
        description: "Chateau Musar, 2017, Bekaa Valley, Lebanon",
      },
    ],
  },
];

export const sectionsForView = (view: MenuView) => menuSections.filter((section) => section.view === view);
