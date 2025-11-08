// Mock data for restaurants and food items

export const restaurants = [
    {
        id: 1,
        name: "Burger Palace",
        image: "https://images.unsplash.com/photo-1654471179701-e6dd7544ae5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWxpY2lvdXMlMjBidXJnZXIlMjBmb29kfGVufDF8fHx8MTc2MjQ1NjkwM3ww&ixlib=rb-4.1.0&q=80&w=1080",
        rating: 4.5,
        deliveryTime: "25-35 min",
        category: "American",
        featured: true
    },
    {
        id: 2,
        name: "Pizza Heaven",
        image: "https://images.unsplash.com/photo-1563245738-9169ff58eccf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzYyNDU4MTU0fDA&ixlib=rb-4.1.0&q=80&w=1080",
        rating: 4.7,
        deliveryTime: "30-40 min",
        category: "Italian",
        featured: true
    },
    {
        id: 3,
        name: "Sushi Master",
        image: "https://images.unsplash.com/photo-1625937751876-4515cd8e78bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXNoaSUyMHBsYXR0ZXJ8ZW58MXx8fHwxNzYyNDg3MDA4fDA&ixlib=rb-4.1.0&q=80&w=1080",
        rating: 4.8,
        deliveryTime: "35-45 min",
        category: "Japanese",
        featured: true
    },
    {
        id: 4,
        name: "Pasta Paradise",
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMGRpc2h8ZW58MXx8fHwxNzYyNDQ4MjEzfDA&ixlib=rb-4.1.0&q=80&w=1080",
        rating: 4.6,
        deliveryTime: "20-30 min",
        category: "Italian",
        featured: false
    }
];

export const foodItems = [
    {
        id: 1,
        name: "Classic Burger",
        description: "Juicy beef patty with lettuce, tomato, and special sauce",
        price: 350,
        image: "https://images.unsplash.com/photo-1654471179701-e6dd7544ae5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWxpY2lvdXMlMjBidXJnZXIlMjBmb29kfGVufDF8fHx8MTc2MjQ1NjkwM3ww&ixlib=rb-4.1.0&q=80&w=1080",
        category: "Burgers",
        restaurantId: 1,
        rating: 4.5
    },
    {
        id: 2,
        name: "Margherita Pizza",
        description: "Fresh mozzarella, tomatoes, and basil on crispy crust",
        price: 450,
        image: "https://images.unsplash.com/photo-1563245738-9169ff58eccf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzYyNDU4MTU0fDA&ixlib=rb-4.1.0&q=80&w=1080",
        category: "Pizza",
        restaurantId: 2,
        rating: 4.7
    },
    {
        id: 3,
        name: "Salmon Sushi Roll",
        description: "Fresh salmon with avocado and cucumber",
        price: 680,
        image: "https://images.unsplash.com/photo-1625937751876-4515cd8e78bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXNoaSUyMHBsYXR0ZXJ8ZW58MXx8fHwxNzYyNDg3MDA4fDA&ixlib=rb-4.1.0&q=80&w=1080",
        category: "Sushi",
        restaurantId: 3,
        rating: 4.8
    },
    {
        id: 4,
        name: "Carbonara Pasta",
        description: "Creamy pasta with bacon, eggs, and parmesan",
        price: 375,
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMGRpc2h8ZW58MXx8fHwxNzYyNDQ4MjEzfDA&ixlib=rb-4.1.0&q=80&w=1080",
        category: "Pasta",
        restaurantId: 4,
        rating: 4.6
    },
    {
        id: 5,
        name: "Pad Thai Noodles",
        description: "Stir-fried rice noodles with shrimp and peanuts",
        price: 190,
        image: "https://images.unsplash.com/photo-1635685296916-95acaf58471f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMG5vb2RsZXN8ZW58MXx8fHwxNzYyNTEyNTUzfDA&ixlib=rb-4.1.0&q=80&w=1080",
        category: "Asian",
        restaurantId: 1,
        rating: 4.4
    },
    {
        id: 6,
        name: "Chocolate Cake",
        description: "Rich chocolate cake with ganache frosting",
        price: 120,
        image: "https://images.unsplash.com/photo-1607257882338-70f7dd2ae344?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNzZXJ0JTIwY2FrZXxlbnwxfHx8fDE3NjI1MjM4ODN8MA&ixlib=rb-4.1.0&q=80&w=1080",
        category: "Desserts",
        restaurantId: 2,
        rating: 4.9
    },
    {
        id: 7,
        name: "Caesar Salad",
        description: "Fresh romaine lettuce with caesar dressing and croutons",
        price: 150,
        image: "https://images.unsplash.com/photo-1649531794884-b8bb1de72e68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwc2FsYWQlMjBib3dsfGVufDF8fHx8MTc2MjUxNzk1NXww&ixlib=rb-4.1.0&q=80&w=1080",
        category: "Salads",
        restaurantId: 4,
        rating: 4.3
    },
    {
        id: 8,
        name: "Chicken Tacos",
        description: "Three soft tacos with grilled chicken and fresh salsa",
        price: 250,
        image: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXhpY2FuJTIwdGFjb3N8ZW58MXx8fHwxNzYyNDc1NjYwfDA&ixlib=rb-4.1.0&q=80&w=1080",
        category: "Mexican",
        restaurantId: 1,
        rating: 4.6
    },
    {
        id: 9,
        name: "BBQ Burger",
        description: "Beef patty with BBQ sauce, onion rings, and cheddar",
        price: 420,
        image: "https://images.unsplash.com/photo-1654471179701-e6dd7544ae5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWxpY2lvdXMlMjBidXJnZXIlMjBmb29kfGVufDF8fHx8MTc2MjQ1NjkwM3ww&ixlib=rb-4.1.0&q=80&w=1080",
        category: "Burgers",
        restaurantId: 1,
        rating: 4.7
    },
    {
        id: 10,
        name: "Pepperoni Pizza",
        description: "Classic pepperoni with mozzarella cheese",
        price: 520,
        image: "https://images.unsplash.com/photo-1563245738-9169ff58eccf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzYyNDU4MTU0fDA&ixlib=rb-4.1.0&q=80&w=1080",
        category: "Pizza",
        restaurantId: 2,
        rating: 4.8
    },
    {
        id: 11,
        name: "Tuna Sushi Set",
        description: "Assorted tuna sushi with wasabi and ginger",
        price: 850,
        image: "https://images.unsplash.com/photo-1625937751876-4515cd8e78bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXNoaSUyMHBsYXR0ZXJ8ZW58MXx8fHwxNzYyNDg3MDA4fDA&ixlib=rb-4.1.0&q=80&w=1080",
        category: "Sushi",
        restaurantId: 3,
        rating: 4.9
    },
    {
        id: 12,
        name: "Pesto Pasta",
        description: "Fresh pasta with homemade basil pesto sauce",
        price: 340,
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMGRpc2h8ZW58MXx8fHwxNzYyNDQ4MjEzfDA&ixlib=rb-4.1.0&q=80&w=1080",
        category: "Pasta",
        restaurantId: 4,
        rating: 4.5
    }
];

export const categories = [
    "All",
    "Burgers",
    "Pizza",
    "Sushi",
    "Pasta",
    "Asian",
    "Mexican",
    "Salads",
    "Desserts"
];
