const menuItems = [
    // Beverages
    {
        id: 'tea',
        name: 'Kenyan Tea',
        description: 'Traditional Kenyan tea with milk',
        price: 374,
        image: './images/DALL·E 2025-03-23 14.24.36 - A cup of steaming Kenyan tea with milk, served in a traditional setting with a saucer and spoon, placed on a wooden table. A teapot is nearby, with st.webp',
        category: 'Beverages'
    },
    {
        id: 'coffee',
        name: 'Coffee',
        description: 'Rich and aromatic coffee',
        price: 499,
        image: './images/coffee.jpeg.jpg',
        category: 'Beverages'
    },
    {
        id: 'coca-cola',
        name: 'Coca-Cola',
        description: 'Classic Coca-Cola',
        price: 374,
        image: './images/DALL·E 2025-03-23 14.25.41 - A chilled glass bottle of Coca-Cola soda with condensation droplets, placed on a wooden table with ice cubes around it. The background is slightly blu.webp',
        category: 'Beverages'
    },
    {
        id: 'orange-juice',
        name: 'Fresh Orange Juice',
        description: 'Freshly squeezed orange juice',
        price: 499,
        image: './images/DALL·E 2025-03-23 14.25.54 - A tall glass of fruit-flavored Pepsi Juice with ice cubes, garnished with fresh fruit slices. The drink has a vibrant color and is placed on a wooden .webp',
        category: 'Beverages'
    },
    {
        id: 'mango-juice',
        name: 'Mango Juice',
        description: 'Sweet and refreshing mango juice',
        price: 499,
        image: './images/DALL·E 2025-03-26 16.02.46 - A refreshing glass of mango juice served in a clear tall glass with ice cubes, garnished with a mango slice. The background is bright and tropical, em.webp',
        category: 'Beverages'
    },
    {
        id: 'passion-juice',
        name: 'Passion Fruit Juice',
        description: 'Tropical passion fruit juice',
        price: 499,
        image: './images/DALL·E 2025-03-26 16.02.52 - A refreshing glass of passion fruit juice served in a clear glass with ice cubes, garnished with a slice of passion fruit. The drink has a rich golden.webp',
        category: 'Beverages'
    },
    {
        id: 'water',
        name: 'Mineral Water',
        description: 'Pure mineral water',
        price: 249,
        image: './images/DALL·E 2025-03-26 16.02.59 - A refreshing bottle of mineral water with a transparent label, condensation on the bottle, and a clean, crisp background. The setting emphasizes purit.webp',
        category: 'Beverages'
    },
    {
        id: 'sprite',
        name: 'Sprite',
        description: 'Lemon-lime soda',
        price: 374,
        image: './images/DALL·E 2025-03-26 16.03.03 - A chilled bottle of Sprite with condensation on the surface, placed on a bright, refreshing background. The label is generic but indicates a lemon-lim.webp',
        category: 'Beverages'
    },
    {
        id: 'fanta',
        name: 'Fanta',
        description: 'Orange soda',
        price: 374,
        image: './images/DALL·E 2025-03-23 14.26.15 - A vibrant orange Fanta soda bottle with a glass of Fanta beside it, both chilled with condensation. The setting is a bright outdoor table with a tropi.webp',
        category: 'Beverages'
    },
    {
        id: 'smoothie',
        name: 'Mixed Fruit Smoothie',
        description: 'Blend of seasonal fruits',
        price: 749,
        image: './images/DALL·E 2025-03-26 16.03.10 - A delicious mixed fruit smoothie served in a tall glass, featuring vibrant colors from blended fruits like mango, berries, and banana. The smoothie is.webp',
        category: 'Beverages'
    },
    // Main Foods
    {
        id: 'chapati',
        name: 'Chapati',
        description: 'Freshly made Kenyan chapati',
        price: 624,
        image: './images/chapati.jpeg.jpg',
        category: 'Foods'
    },
    {
        id: 'pilau',
        name: 'Pilau',
        description: 'Spiced rice with meat',
        price: 1624,
        image: './images/pilau.jpeg.jpg',
        category: 'Foods'
    },
    {
        id: 'chicken',
        name: 'Grilled Chicken',
        description: 'Perfectly grilled chicken with spices',
        price: 1999,
        image: './images/chicken.jpeg.jpg',
        category: 'Foods'
    },
    {
        id: 'steak',
        name: 'Steak',
        description: 'Premium cut steak',
        price: 3249,
        image: './images/steak.jpeg.jpg',
        category: 'Foods'
    },
    {
        id: 'chips',
        name: 'French Fries',
        description: 'Crispy golden fries',
        price: 874,
        image: './images/chips.jpeg.jpg',
        category: 'Foods'
    },
    {
        id: 'githeri',
        name: 'Githeri',
        description: 'Traditional Kenyan beans and maize',
        price: 1124,
        image: './images/Githeri.jpeg.jpg',
        category: 'Foods'
    },
    {
        id: 'injera',
        name: 'Injera',
        description: 'Ethiopian flatbread with stew',
        price: 1374,
        image: './images/injera.jpeg.jpg',
        category: 'Foods'
    },
    // Desserts
    {
        id: 'malva-pudding',
        name: 'Malva Pudding',
        description: 'Traditional South African dessert',
        price: 874,
        image: './images/malva pudding.jpeg.jpg',
        category: 'Desserts'
    },
    {
        id: 'koeksisters',
        name: 'Koeksisters',
        description: 'Traditional South African pastry',
        price: 624,
        image: './images/koeksisters.jpeg.jpg',
        category: 'Desserts'
    },
    {
        id: 'basbousa',
        name: 'Basbousa',
        description: 'Middle Eastern semolina cake',
        price: 749,
        image: './images/Basbousa.jpeg.jpg',
        category: 'Desserts'
    },
    // Snacks
    {
        id: 'mandazi',
        name: 'Mandazi',
        description: 'East African doughnuts',
        price: 499,
        image: './images/mandazi.jpeg.jpg',
        category: 'Snacks'
    },
    {
        id: 'puff-puff',
        name: 'Puff Puff',
        description: 'West African dough balls',
        price: 499,
        image: './images/puff puff.jpeg.jpg',
        category: 'Snacks'
    },
    {
        id: 'biltong',
        name: 'Biltong',
        description: 'South African dried meat',
        price: 999,
        image: './images/Biltong.jpeg.jpg',
        category: 'Snacks'
    },
    {
        id: 'sausages',
        name: 'Sausages',
        description: 'Grilled sausages with spices',
        price: 1124,
        image: './images/sausages.jpeg.jpg',
        category: 'Snacks'
    },
    // Liquor
    {
        id: 'county-wine',
        name: 'County',
        description: 'Local Kenyan wine with rich flavor',
        price: 799,
        image: './images/county drink.jpeg.jpg',
        category: 'Liquor'
    },
    {
        id: 'tusker',
        name: 'Tusker Lager',
        description: 'Kenya\'s most popular beer',
        price: 624,
        image: './images/I mean, when in Kenya_...Tusker Lager Nairobi, Kenya It my mission to drink all alcohols that have elephants on the label Kenya here i come!.jpg',
        category: 'Liquor'
    },
    {
        id: 'whitecap',
        name: 'White Cap',
        description: 'Smooth and refreshing lager',
        price: 624,
        image: './images/White Cap Lager from Kenya_.jpeg.jpg',
        category: 'Liquor'
    },
    {
        id: 'tusker-malt',
        name: 'Tusker Malt',
        description: 'Rich and full-bodied malt beer',
        price: 749,
        image: './images/Tusker Malt_ Kenyan lager_.jpeg.jpg',
        category: 'Liquor'
    },
    {
        id: 'vodka',
        name: 'Vodka',
        description: 'Premium vodka (40% ABV)',
        price: 1124,
        image: './images/Grey Goose Vodka Martini with a Twist.jpeg.jpg',
        category: 'Liquor'
    },
    {
        id: 'gin',
        name: 'Gin',
        description: 'London dry gin (40% ABV)',
        price: 1249,
        image: './images/DALL·E 2025-03-26 16.03.26 - A bottle of gin with a sleek and elegant design, placed next to a glass filled with gin and tonic, garnished with a slice of lime and ice cubes. The s.webp',
        category: 'Liquor'
    },
    {
        id: 'whiskey',
        name: 'Whiskey',
        description: 'Blended whiskey (40% ABV)',
        price: 1624,
        image: './images/Jack Daniels Releases Single Barrel Whiskey in Honor of Motörhead.jpeg.jpg',
        category: 'Liquor'
    },
    {
        id: 'wine-red',
        name: 'Red Wine',
        description: 'Full-bodied red wine',
        price: 999,
        image: './images/b6e103d8-86c9-44d7-abc1-76c885927f12.jpeg.jpg',
        category: 'Liquor'
    },
    {
        id: 'wine-white',
        name: 'White Wine',
        description: 'Crisp and refreshing white wine',
        price: 999,
        image: './images/ChatGPT Image Mar 28, 2025, 03_44_04 PM.png',
        category: 'Liquor'
    },
    {
        id: 'rum',
        name: 'Rum',
        description: 'Aged rum (40% ABV)',
        price: 1374,
        image: './images/DALL·E 2025-03-26 16.03.35 - A premium bottle of rum with a classic label, placed beside a glass filled with dark rum on the rocks. The scene has a warm, cozy ambiance with soft l.webp',
        category: 'Liquor'
    },
    {
        id: 'tequila',
        name: 'Tequila',
        description: '100% agave tequila (40% ABV)',
        price: 1499,
        image: './images/Tequila Shots Cocktail.jpeg.jpg',
        category: 'Liquor'
    },
    {
        id: 'cognac',
        name: 'Cognac',
        description: 'VSOP cognac (40% ABV)',
        price: 1999,
        image: './images/MENUET Cognac_..ᘡղbᘠ.jpg',
        category: 'Liquor'
    },
    {
        id: 'cocktail-mojito',
        name: 'Mojito',
        description: 'Classic rum cocktail with mint and lime',
        price: 1124,
        image: './images/Blue Mojito Recipe - Blue Curacao Mojito Cocktail.jpeg.jpg',
        category: 'Liquor'
    },
    {
        id: 'cocktail-margarita',
        name: 'Margarita',
        description: 'Tequila cocktail with lime and salt',
        price: 1249,
        image: './images/The Classic Margarita Recipe Never Goes Out of Style.jpeg.jpg',
        category: 'Liquor'
    },
    {
        id: 'cocktail-old-fashioned',
        name: 'Old Fashioned',
        description: 'Classic whiskey cocktail with bitters',
        price: 1374,
        image: './images/18 Old Fashioned Cocktail Recipes (1 Classic & 17 Variations).jpeg.jpg',
        category: 'Liquor'
    },
    {
        id: 'chrome-gin',
        name: 'Chrome Gin',
        description: 'Premium Chrome gin (40% ABV)',
        price: 1499,
        image: './images/Gilbey\'s.jpeg.jpg',
        category: 'Liquor'
    },
    {
        id: 'guinness',
        name: 'Guinness',
        description: 'Rich and creamy stout beer',
        price: 749,
        image: './images/DALL·E 2025-03-26 16.04.35 - A pint of Guinness stout beer in a classic glass with a thick, creamy foam head. The glass is placed on a wooden pub table with a warm, inviting backg.webp',
        category: 'Liquor'
    }
];

const staff = [
    {
        id: 'chef1',
        name: 'Charles Muriithi',
        role: 'Head Chef',
        qualification: 'Culinary Arts Degree',
        experience: '15 years of experience',
        image: './images/Charles Muriithi.jpeg.jpg'
    },
    {
        id: 'waiter1',
        name: 'Innocent Mburu',
        role: 'waiter',
        qualification: 'Hospitality Management',
        experience: '5 years of experience',
        image: './images/Innocent.jpeg.jpg'
    },
    {
        id: 'waiter2',
        name: 'Nelson Njoroge',
        role: 'waiter',
        qualification: 'Customer Service Certification',
        experience: '3 years of experience',
        image: './images/Nelson.jpeg.jpg'
    },
    {
        id: 'waiter3',
        name: 'Filex Mburu',
        role: 'waiter',
        qualification: 'Customer Service Certification',
        experience: '3 years of experience',
        image: './images/Filex.jpeg.jpg'
    },
    {
        id: 'waiter4',
        name: 'Kelvin Kagwima',
        role: 'waiter',
        qualification: 'Customer Service Certification',
        experience: '3 years of experience',
        image: './images/Kelvin Kagwima.jpeg.jpg'
    },
    {
        id: 'waiter5',
        name: 'Evans Thuo Edward',
        role: 'waiter',
        qualification: 'Customer Service Certification',
        experience: '3 years of experience',
        image: './images/Esko.jpeg.jpg'
    }
];

const accommodations = [
    {
        id: 'standard',
        name: 'Standard Room',
        description: 'Comfortable room with essential amenities including a cozy bed, bedside table, and window with curtains. Perfect for solo travelers or couples.',
        price: 4999,
        category: 'standard',
        image: './images/DALL·E 2025-03-26 16.02.11 - A realistic hotel standard room with a cozy bed, simple decor, a bedside table, a lamp, and a window with curtains. The room has a clean and welcoming.webp'
    },
    {
        id: 'deluxe',
        name: 'Deluxe Room',
        description: 'Spacious room with premium amenities including a king-size bed, modern furniture, and a stylish seating area. Ideal for families or those seeking extra comfort.',
        price: 7999,
        category: 'deluxe',
        image: './images/DALL·E 2025-03-26 16.02.40 - A luxurious hotel executive room featuring a spacious layout, a premium king-size bed, modern furniture, a stylish seating area, a work desk, warm amb.webp'
    },
    {
        id: 'suite',
        name: 'Executive Suite',
        description: 'Ultimate luxury suite featuring a separate living area, premium king-size bed, modern furniture, and a dedicated work space. Perfect for business travelers or those seeking the finest accommodations.',
        price: 12999,
        category: 'suite',
        image: './images/DALL·E 2025-03-26 16.31.01 - A luxurious executive suite room in a five-star hotel. The room features a spacious king-size bed with plush bedding, elegant wooden furniture, and mo.webp'
    }
]; 