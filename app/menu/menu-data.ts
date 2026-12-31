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

export const MENU_GRATUITY_NOTE = "22% gratuity will be included in the total bill for groups 6 or more.";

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
      {
        name: "Tia",
        price: "$22",
        dietary: ["GF"],
        description: "Marinated chicken breast skewer, creamy feta pistachio & jalapeño paste, Lebanese salata, and coriander garlic potatoes",
      },
      {
        name: "Freshway",
        price: "$22",
        dietary: ["GF"],
        description: "Minced beef skewer, boring hummus, Lebanese salata, coriander garlic potatoes",
      },
      {
        name: "Samake",
        price: "$24",
        dietary: ["GF"],
        description: "Marinated fried fish (4), baba ghanoush, Lebanese salata, coriander garlic potatoes",
      },
    ],
  },
  {
    id: "salad",
    view: "food",
    navLabel: "Salad",
    title: "Lebanese Salata · Salad",
    items: [
      {
        name: "Fattoush",
        price: "$24",
        dietary: ["V", "GF"],
        description: "The queen, the OG of the Lebanese table, is crunchy, dramatic, and always dressed better than everyone else.",
      },
      {
        name: "Warm Chickpea Salad",
        price: "$23",
        dietary: ["V", "GF"],
        description: "It’s self-explanatory, with jalepeño yogurt dressing. (It’s really good, just saying...)",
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
        name: "Over-rated Mykonos",
        price: "$17",
        dietary: ["V", "GF"],
        description: "Creamy feta pistachio and jalapeño pesto",
        note: "Accompanied with:",
        variations: [
          { name: "Ya Waylee Charred Veggies", price: "$24" },
          { name: "Big Daddy Fried Cabbage", price: "$25" },
          { name: "Hell Yeah Cauliflower", price: "$26" },
        ],
      },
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
      {
        name: "Zaloouk",
        price: "$23",
        dietary: ["V", "GF"],
        description: "Moroccan-style eggplant cooked with onion, peppers and tomato chutney",
      },
      {
        name: "Arak Mistress",
        price: "$24",
        dietary: ["V", "GF"],
        description: "BBQ eggplant paste, topped with fried eggplant, toasted walnuts and drizzled with zesty jalapeño oil",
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
        name: "Jwenehh",
        price: "$34",
        dietary: ["GF"],
        description: "BBQ chicken flats drizzled with coriander sauce, with side of charred veggies, spicy potatoes & garlic-fried olives.",
      },
      {
        name: "The Better Sibling",
        price: "$38",
        description: "Too lazy to type – it’s exactly like Fatteh Bohemian but with ground beef.",
      },
      {
        name: "Sunday in Beirut",
        price: "$34",
        dietary: ["GF"],
        description: "Charred veggies with spicy potato, BBQ chicken thighs, drizzled with zesty jalapeño oil and garlic fried olives",
      },
      {
        name: "Bar Bar",
        price: "$35",
        dietary: ["GF"],
        description: "Charred veggies with marinated chicken breast, spicy potatoes and garlic-fried olives, drizzled with zesty jalapeño oil",
      },
      {
        name: "Kafta",
        price: "$36",
        dietary: ["GF"],
        description: "Minced beef skewers with zesty jalapeño oil, charred veggies mixed with spicy potato and garlic fried olives",
      },
      {
        name: "E-Man",
        price: "$36",
        dietary: ["GF"],
        description: "Charred veggie, marinated fried fish, spicy potatoes and fried garlic olives",
      },
      {
        name: "Memories of Marrakesh",
        price: "$38",
        dietary: ["GF"],
        description: "Shakshouka, fried halloumi, BBQ kafta, and Lebanese garlic potatoes",
      },
      {
        name: "Mawzzat",
        price: "$44",
        dietary: ["GF"],
        description: "Better than omak (your mother’s) lamb shank, seven-spice rice mixed with sautéed prunes, apricots, and roasted almonds, served with a side of Lebanese yogurt salad",
      },
      {
        name: "Only in Beirut",
        price: "$43",
        dietary: ["GF"],
        description: "Expensive-for-no-reason lamb chops, charred veggies mixed with spicy potatoes, with a side of boring hummus and Lebanese yogurt salad",
      },
      {
        name: "Ganam Shoulder",
        price: "$40",
        dietary: ["GF"],
        description: "Oven-roasted lamb shoulder, sautéed onions and tomato mixed with garlic potatoes, on a bed of hummus",
      },
      {
        name: "Maro’s Favourite",
        price: "$41",
        dietary: ["GF"],
        description: "Seven-spice rice mixed with fried eggplant, pulled lamb, sautéed onions and tomatoes, served with Lebanese yogurt salad",
      },
      {
        name: "Bassata",
        price: "$35",
        dietary: ["V", "GF"],
        description: "Charred veggies, spicy potatoes and your choice of falafel or halloumi cheese (not half and half, Karen)",
      },
      {
        name: "Fatteh Bohemian",
        price: "$35",
        dietary: ["V"],
        description: "Layers of warm chickpeas, crispy fried eggplant, and mint-infused yogurt, crowned with crunchy pita chips and toasted almonds",
      },
      {
        name: "Mosadek",
        price: "$33",
        dietary: ["V", "GF"],
        description: "Shakshouka with fried eggplant mixed with warm chickpeas",
      },
    ],
  },
  {
    id: "sides",
    view: "food",
    navLabel: "Sides",
    title: "Sides",
    items: [
      { name: "Grilled Chicken Breast", price: "$20" },
      { name: "Chicken Thighs", price: "$18" },
      { name: "Beef Kafta Skewers", price: "$20" },
      { name: "Sesame Flatbread", price: "$4" },
      { name: "Fish", price: "$18" },
      { name: "Halloumi", price: "$20" },
      { name: "Falafel", price: "$18" },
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
      {
        name: "Om Eliana",
        price: "$22",
        description: "Phyllo dough layered with a mix of nuts & raisins, paired with warm karak tea. Topped with karak cremeux.",
      },
      {
        name: "Semolina Gâteau",
        price: "$20",
        description: "Done with a touch of perfection–cardamom simple syrup topped with hazelnut cremeux & hazelnut tuille.",
      },
    ],
  },
  {
    id: "hot-drinks",
    view: "drinks",
    navLabel: "Hot drinks",
    title: "Drinks (Hot)",
    items: [
      { name: "Cortadito", price: "$3.50" },
      {
        name: "Persian Tea",
        price: "$4.50",
        description: "Black tea with cardamom and orange blossom",
      },
      {
        name: "Tehran Fog",
        price: "$6",
        description: "Persian tea with orange blossom sugar and steamed milk",
      },
      { name: "Mint and Hot Water", price: "$2.50" },
      { name: "Mint and lemon Hot Water", price: "$3" },
      { name: "Hot Chocolate", price: "$5.50" },
      { name: "Turkish Coffee", price: "$4" },
      { name: "Double Espresso", price: "$4" },
      { name: "Americano", price: "$4" },
      { name: "Espresso Macchiato", price: "$4.50" },
      { name: "Cortado", price: "$5" },
      { name: "Honey and Cardamom Cortado", price: "$6" },
      { name: "Latte", price: "$5.50" },
      { name: "Cappuccino", price: "$5.50" },
      { name: "Mocha", price: "$6" },
    ],
  },
  {
    id: "cold-drinks",
    view: "drinks",
    navLabel: "Cold drinks",
    title: "Drinks (Cold)",
    items: [
      {
        name: "Hibiscus Frappe",
        price: "$12",
        description: "Hibiscus tea syrup, lemon juice, blended with ice.",
      },
      { name: "Iced Americano", price: "$4" },
      { name: "Iced Latte", price: "$5.50" },
      { name: "Iced Mocha", price: "$6" },
      { name: "Iced Hot Chocolate", price: "$5.50" },
      {
        name: "Rose Water Lemonade",
        price: "$11",
        description: "Rose syrup, lemon juice & sparkling water.",
      },
      {
        name: "Cassis",
        price: "$12",
        description: "Mulberry syrup, lemon juice & ginger beer.",
      },
      {
        name: "Blossom Lemonade Frappe",
        price: "$12",
        description: "Lemon, orange blossom syrup, blended with ice.",
      },
      { name: "Ginger Ale", price: "$3.75" },
      { name: "Orange Soda", price: "$3.75" },
      { name: "Black Cherry", price: "$3.75" },
      { name: "Root Beer", price: "$3.75" },
      { name: "Sparkling Water", price: "$4" },
      { name: "Ginger Beer", price: "$4" },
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
      {
        name: "Marteyy",
        price: "$20",
        description: "Gin (2oz), fresh basil, lemon juice, simple syrup, orange blossom, garnished with basil.",
      },
      {
        name: "Hobe-eh’ Rose Margarita",
        price: "$19",
        description: "Tequila (2oz), Cointreau (0.5), Rose syrup, Orange blossom water (dash), Lemon juice, Garnished with dried rose petal rim.",
      },
      {
        name: "Khaye-eh’ Beirut Sour",
        price: "$21",
        description: "Gin (2oz), St. Germain (0.5), Cucumber juice, Lemon Juice, Simple Syrup & Mint, Top up with Sparkling wine, Garnished with Cucumber Peel.",
      },
      {
        name: "Ma3l-meeh’",
        price: "$19",
        description: "Whiskey (1.5oz), Triple sec (0.5), Egg whites, Angostura bitters, Orange blossom syrup, Lemon juice, Garnished with Dried lime, Bitters",
      },
      {
        name: "Maro's Favourite",
        price: "$20",
        description: "Bourbon (2oz), Passion fruit liquer (0.5oz), Passionfruit juice, Fresh mint, Lime juice, Egg whites, Garnished with Dried lime with Mint sprig",
      },
      {
        name: "Haram Martini",
        price: "$19",
        description: "Salted caramel/Hazelnut(teaspoon), Espresso (1oz), Vodka (1.5oz), Kahlua (0.5oz), Garnished with glass rimmed with salted caramel/hazelnut",
      },
      {
        name: "Mimosa",
        price: "$16",
        description: "Sparkling wine, grapefruit/passionfruit/orange juice",
      },
    ],
  },
  {
    id: "beer",
    view: "drinks",
    navLabel: "Beer",
    title: "Beer",
    items: [
      { name: "Lagershed IPA (6%)", price: "$10" },
      { name: "Fairweather High Grade IPA (6.2%)", price: "$10" },
      { name: "Fairweather Donna Pilsner (5.2%)", price: "$10" },
      { name: "Fairweather Priceless Pale Ale (5.6%)", price: "$10" },
      { name: "Fairweather Dream Pop Dry-Hopped Sour (6.2%)", price: "$10" },
      { name: "Lagershed Original Lager (5.2%)", price: "$10" },
      { name: "Lagershed Ultra Light Lager (3.5%)", price: "$10" },
      { name: "Barrelshed Amber Ale (6.5%)", price: "$10" },
    ],
  },
  {
    id: "white-wine",
    view: "drinks",
    navLabel: "White wine",
    title: "White Wine",
    items: [
      {
        name: "Pinot Grigio",
        prices: [
          { size: "6 oz", amount: "$13" },
          { size: "9 oz", amount: "$18" },
          { size: "Bottle", amount: "$50" },
        ],
        description: "Peter Zemmer, 2025, Alto-Adige, Italy",
      },
      {
        name: "Sauvignon Blanc",
        prices: [
          { size: "6 oz", amount: "$14" },
          { size: "9 oz", amount: "$19" },
          { size: "Bottle", amount: "$55" },
        ],
        description: "‘Soleil’, Chateau Haut Rigal, 2024, Friuli, Italy",
      },
      {
        name: "Salvatiano",
        prices: [
          { size: "6 oz", amount: "$15" },
          { size: "9 oz", amount: "$21" },
          { size: "Bottle", amount: "$60" },
        ],
        description: "‘Mylonas Winery’ 2024, Attica, Greece",
      },
      {
        name: "Jeune White",
        prices: [
          { size: "6 oz", amount: "$20" },
          { size: "9 oz", amount: "$27" },
          { size: "Bottle", amount: "$80" },
        ],
        description: "Chateau Musar, 2023, Bekaa Valley, Lebanon",
      },
    ],
  },
  {
    id: "red-wine",
    view: "drinks",
    navLabel: "Red wine",
    title: "Red Wine",
    items: [
      {
        name: "Côtes-du-Rhône",
        prices: [
          { size: "6 oz", amount: "$16" },
          { size: "9 oz", amount: "$22" },
          { size: "Bottle", amount: "$65" },
        ],
        description: "‘Princes d’Orange’, Domaine de Boissan 2023, Rhône Valley, France",
      },
      {
        name: "El Pedal",
        prices: [
          { size: "6 oz", amount: "$13" },
          { size: "9 oz", amount: "$18" },
          { size: "Bottle", amount: "$50" },
        ],
        description: "Hermanos Hernaiz, 2023, Rioja, Spain",
      },
      {
        name: "Primitivo",
        prices: [
          { size: "6 oz", amount: "$15" },
          { size: "9 oz", amount: "$20" },
          { size: "Bottle", amount: "$60" },
        ],
        description: "‘Salento’ 2024, Palamá Puglai, Italy",
      },
      {
        name: "Jeune Red",
        prices: [
          { size: "6 oz", amount: "$20" },
          { size: "9 oz", amount: "$27" },
          { size: "Bottle", amount: "$80" },
        ],
        description: "Chateau Musar, 2021, Bekaa Valley, Lebanon",
      },
      {
        name: "Musar Red",
        prices: [{ size: "Bottle", amount: "$160" }],
        description: "Chateau Musar, 2017, Bekaa Valley, Lebanon",
      },
    ],
  },
  {
    id: "rose",
    view: "drinks",
    navLabel: "Rosé",
    title: "Rosé",
    items: [
      {
        name: "Jeune Rosé",
        prices: [
          { size: "6 oz", amount: "$20" },
          { size: "9 oz", amount: "$27" },
          { size: "Bottle", amount: "$80" },
        ],
        description: "Chateau Musar, 2022, Bekaa Valley, Lebanon",
      },
    ],
  },
  {
    id: "sparkling",
    view: "drinks",
    navLabel: "Sparkling",
    title: "Sparkling",
    items: [
      {
        name: "Crémant de Limoux",
        prices: [
          { size: "9 oz", amount: "$22" },
          { size: "Bottle", amount: "$65" },
        ],
        description: "Grande Cuvée 1531 de Sieur d’Arques, Roussillon, France",
      },
    ],
  },
];

export const sectionsForView = (view: MenuView) => menuSections.filter((section) => section.view === view);

export const resolveMenuSectionId = (id: string) => {
  if (id === "wine") return "white-wine";
  if (id === "mimi") return "dessert";
  return id;
};
