export interface MenuItem {
  name: string;
  price: string;
  description: string;
  category: string;
  subcategory?: string;
  popular?: boolean;
  spicy?: boolean;
  vegetarian?: boolean;
  glutenFree?: boolean;
}

export const menuData: MenuItem[] = [
  // APPETIZERS
  {
    name: 'Ahi Tuna',
    price: '$16',
    description: '6oz lightly seared sliced Ahi tuna steak, seasoned and served with Hawaiian aioli, teriyaki and wasabi cream sauce',
    category: 'Appetizers',
    popular: true,
  },
  {
    name: 'Chicken Skewers',
    price: '$15',
    description: 'Grilled bell pepper, onion and pineapple. Served with teriyaki and Hawaiian aioli',
    category: 'Appetizers',
  },
  {
    name: 'Salmon Skewers',
    price: '$15',
    description: 'Grilled bell pepper, onion and pineapple. Served with teriyaki and Hawaiian aioli',
    category: 'Appetizers',
  },
  {
    name: 'Bavarian Pretzel',
    price: '$14',
    description: 'Extra large, soft, warm pretzel, served with creamy beer cheese',
    category: 'Appetizers',
    vegetarian: true,
  },
  {
    name: 'Naan Flatbread',
    price: '$14',
    description: 'Toasted herb naan bread, topped with onion jam, spinach, artichoke hearts, cherry tomatoes, mozzarella and parmesan cheese',
    category: 'Appetizers',
    vegetarian: true,
  },
  {
    name: 'Chicken Wings',
    price: '$14',
    description: '6 wings tossed in choice of sauce: house BBQ, whiskey BBQ, spicy honey BBQ, Gochujang, or diablo sauce',
    category: 'Appetizers',
    spicy: true,
  },
  {
    name: 'Oysters',
    price: '$17',
    description: 'Raw or baked - six oysters served with cocktail, horseradish and lemon slices',
    category: 'Appetizers',
  },
  {
    name: 'Honey Glazed Prawns',
    price: '$14',
    description: 'Tossed in spicy honey sauce, served over coleslaw',
    category: 'Appetizers',
    spicy: true,
  },
  {
    name: 'Cajun Shrimp',
    price: '$15',
    description: 'With Creole Remoulade sauce',
    category: 'Appetizers',
    spicy: true,
  },
  {
    name: 'Steak Bites',
    price: '$16',
    description: 'Grilled steak, diced into bite size pieces, served with bourbon blue cheese sauce and ciabatta bread',
    category: 'Appetizers',
    popular: true,
  },
  {
    name: 'Spinach & Artichoke Dip',
    price: '$12',
    description: 'Served with seasoned tortilla chips',
    category: 'Appetizers',
    vegetarian: true,
  },
  {
    name: 'Loaded Fries',
    price: '$11',
    description: 'Beer battered fries topped with American cheese sauce, burger sauce, green onions and parmesan cheese',
    category: 'Appetizers',
    vegetarian: true,
  },
  {
    name: 'Garlic Rosemary Fries',
    price: '$12',
    description: 'Tossed with garlic butter and parmesan cheese, served with ranch',
    category: 'Appetizers',
    vegetarian: true,
  },
  {
    name: 'Coconut Shrimp',
    price: '$8',
    description: 'Served with Hawaiian Aioli',
    category: 'Appetizers',
  },

  // SALADS
  {
    name: 'Mixed Green Salad',
    price: '$10',
    description: 'Organic spring mix, toasted almonds, craisins, feta cheese, cherry tomatoes and croutons',
    category: 'Salads',
    vegetarian: true,
    glutenFree: true,
  },
  {
    name: 'Spinach Apple Salad',
    price: '$12',
    description: 'Fresh apples, red onion, feta cheese and toasted almonds with black raspberry vinaigrette',
    category: 'Salads',
    vegetarian: true,
  },
  {
    name: 'Asian Chicken Salad',
    price: '$19',
    description: 'Mixed greens in ginger orange sesame dressing, with edamame, carrots, cucumber, sesame seeds, almonds and wonton crisps',
    category: 'Salads',
    popular: true,
  },
  {
    name: 'Cobb Salad',
    price: '$13',
    description: 'Romaine hearts with bacon, tomatoes, almonds, red onion, blue cheese crumbles and house made blue cheese dressing',
    category: 'Salads',
  },
  {
    name: 'Beet & Orange Salad',
    price: '$21',
    description: 'Roasted beets, red onions, sliced oranges, toasted garbanzo beans, feta cheese on mixed greens with grilled chicken, blood orange vinaigrette',
    category: 'Salads',
  },
  {
    name: 'Caesar Salad',
    price: '$10',
    description: 'Romaine tossed with parmesan cheese and croutons in creamy Caesar dressing',
    category: 'Salads',
  },

  // SOUPS
  {
    name: 'Clam Chowder',
    price: '$7-$17',
    description: 'House specialty served with oyster crackers. Available in Small ($7), Large ($12), or Bread Bowl ($17)',
    category: 'Soups',
    popular: true,
  },
  {
    name: 'Tomato Soup & Grilled Cheese',
    price: '$13',
    description: 'House made creamy tomato soup with pepper jack and provolone grilled cheese on sourdough',
    category: 'Soups',
    vegetarian: true,
  },

  // SEAFOOD ENTREES
  {
    name: 'Blackened Salmon',
    price: '$29',
    description: 'Hand-cut fresh Alaskan salmon filet with blackening spices, pan seared, topped with fresh kiwi salsa. Served with rice pilaf and seasonal vegetables',
    category: 'Entrees',
    subcategory: 'Seafood',
    popular: true,
    glutenFree: true,
  },
  {
    name: 'Herb Butter Salmon',
    price: '$28',
    description: '8oz fresh salmon filet grilled and topped with herb butter, served with rice pilaf and seasonal vegetables',
    category: 'Entrees',
    subcategory: 'Seafood',
    glutenFree: true,
  },
  {
    name: 'Cioppino',
    price: '$45',
    description: 'Clams, mussels, shrimp and white fish topped with seasonal crab legs, served in light Italian broth over linguini',
    category: 'Entrees',
    subcategory: 'Seafood',
    popular: true,
  },
  {
    name: 'Fish & Chips',
    price: '$24',
    description: '2 pieces of 3oz house battered cod served with beer battered fries and vegetables',
    category: 'Entrees',
    subcategory: 'Seafood',
  },

  // POULTRY ENTREES
  {
    name: 'Chicken Marsala',
    price: '$24',
    description: 'Sautéed chicken breast in house made creamy marsala with mushrooms, onions, marsala wine and cream. Served with rice pilaf and seasonal vegetables',
    category: 'Entrees',
    subcategory: 'Poultry',
  },
  {
    name: 'Chicken Piccata',
    price: '$24',
    description: '8oz chicken breast pan seared in house-made piccata sauce with lemon, white wine, garlic, cream and capers. Served with rice pilaf and seasonal vegetables',
    category: 'Entrees',
    subcategory: 'Poultry',
  },
  {
    name: 'Herb Butter Chicken',
    price: '$22',
    description: 'Grilled chicken topped with herb butter, served with rice pilaf and vegetables',
    category: 'Entrees',
    subcategory: 'Poultry',
    glutenFree: true,
  },

  // BEEF ENTREES
  {
    name: 'New York Steak',
    price: '$38',
    description: 'Grilled 10oz hand-cut Angus beef New York steak, served with garlic mashed potatoes topped with creamy marsala and seasonal vegetables',
    category: 'Entrees',
    subcategory: 'Beef',
    popular: true,
    glutenFree: true,
  },
  {
    name: 'Ribeye Steak',
    price: '$43',
    description: 'Grilled 12oz hand-cut Angus beef ribeye served with garlic mashed potatoes topped with creamy marsala and seasonal vegetables',
    category: 'Entrees',
    subcategory: 'Beef',
    popular: true,
    glutenFree: true,
  },

  // PORK ENTREES
  {
    name: 'Pork Schnitzel',
    price: '$28',
    description: 'Pork tenderloin tenderized and panko breaded, served with creamy piccata sauce, mashed potatoes and seasonal vegetables',
    category: 'Entrees',
    subcategory: 'Pork',
  },

  // BURGERS & SANDWICHES
  {
    name: 'BBQ Burger',
    price: '$18',
    description: '8oz hand-pressed Angus beef with cheddar cheese, smoked applewood bacon, beer battered onion rings and house BBQ sauce, served with fries',
    category: 'Burgers & Sandwiches',
    popular: true,
  },
  {
    name: 'Double Whiskey Burger',
    price: '$24',
    description: 'Two 8oz hand-pressed Angus beef patties with two slices of cheddar cheese, three pieces of applewood bacon, two beer battered onion rings and house whiskey BBQ sauce, served with fries',
    category: 'Burgers & Sandwiches',
    popular: true,
  },
  {
    name: 'Classic Burger',
    price: '$17',
    description: '8oz hand-pressed Angus beef burger with lettuce, tomato, red onion, American cheese and burger sauce, served with fries',
    category: 'Burgers & Sandwiches',
  },
  {
    name: 'French Dip',
    price: '$23',
    description: 'Thinly sliced ribeye dipped in au jus and seared with sautéed onions and bell pepper, topped with melted provolone cheese and garlic aioli on ciabatta roll, served with fries and au jus',
    category: 'Burgers & Sandwiches',
  },
  {
    name: 'Ahi Tuna Sandwich',
    price: '$22',
    description: '6oz seasoned sliced seared Ahi on brioche seeded bun with Asian slaw, pickled onions and Hoisin sauce, served with battered fries',
    category: 'Burgers & Sandwiches',
  },
  {
    name: 'Chicken Club',
    price: '$19',
    description: 'Grilled chicken breast on focaccia roll with provolone, bacon, lettuce, tomato, onion, avocado, and roasted garlic aioli, served with fries',
    category: 'Burgers & Sandwiches',
  },

  // PASTA
  {
    name: 'Shrimp Alfredo',
    price: '$25',
    description: 'Creamy Alfredo sauce with grilled shrimp skewers over linguini, parmesan, seasonal vegetables and ciabatta bread',
    category: 'Pasta',
  },
  {
    name: 'Chicken Alfredo',
    price: '$23',
    description: 'Creamy Alfredo sauce with grilled and sliced chicken breast over linguini, served with parmesan, seasonal vegetables and ciabatta bread',
    category: 'Pasta',
  },
  {
    name: 'Mediterranean Pasta',
    price: '$23',
    description: 'Tomato, artichoke heart, Mediterranean olive blend, garlic, onion, spinach and mushrooms, balsamic vinegar over penne pasta with ciabatta bread',
    category: 'Pasta',
    vegetarian: true,
  },
  {
    name: 'Wild Mushroom Ravioli',
    price: '$24',
    description: 'Pasta filled with wild mushroom and ricotta cheese, topped with Parma Rosa, parmesan cheese, served with seasonal vegetables and ciabatta bread',
    category: 'Pasta',
    vegetarian: true,
  },
  {
    name: 'Three Cheese Ravioli',
    price: '$25',
    description: 'Three cheese raviolis baked in vodka cream sauce topped with melted mozzarella, served with seasonal vegetables',
    category: 'Pasta',
    vegetarian: true,
  },
  {
    name: 'Jambalaya',
    price: '$27',
    description: 'Andouille sausage, shrimp, chicken, bell peppers, onion, garlic and tomato sautéed in garlic herb butter, white wine and creamy Cajun sauce on linguini, topped with parmesan',
    category: 'Pasta',
    spicy: true,
    popular: true,
  },
  {
    name: 'Braised Short Rib Pasta',
    price: '$34',
    description: 'Braised short rib sautéed with mushrooms, cherry tomato, red onion and garlic, topped with green onion and parmesan cheese, served with ciabatta bread',
    category: 'Pasta',
    popular: true,
  },
  {
    name: 'Bolognese',
    price: '$25',
    description: 'Served over egg pappardelle pasta. Beef, pork and tomato based sauce, served with vegetables and sliced bread',
    category: 'Pasta',
  },
  {
    name: 'Pesto Penne',
    price: '$24',
    description: 'Penne tossed in creamy pesto sauce with chicken, sundried tomatoes and parmesan cheese, topped with toasted pine nuts',
    category: 'Pasta',
  },
];

export const categories = [
  'All',
  'Appetizers',
  'Salads',
  'Soups',
  'Entrees',
  'Burgers & Sandwiches',
  'Pasta',
];
