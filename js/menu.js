
// Coffee menu data

const coffees = [
    {
        name: "Espresso",
        image: "espresso.jpg",
        category: "hot-coffee",
        price: 120,
        description: "A small, concentrated shot of coffee.",
        taste: "Bold and intense",
        preparation: "Extract hot water through finely ground coffee under pressure.",
        ingredients: "18g coffee grounds, approximately 36ml espresso yield",
        temperature: "Hot",
        strength: "Strong",
        allergens: "None in the standard recipe"
    },
    {
        name: "Americano",
        image: "americano.jpg",
        category: "hot-coffee",
        price: 180,
        description: "Espresso diluted with hot water.",
        taste: "Smooth and bold",
        preparation: "Add hot water to freshly brewed espresso.",
        ingredients: "30ml espresso, 120ml hot water",
        temperature: "Hot",
        strength: "Medium",
        allergens: "None in the standard recipe"
    },
    {
        name: "Cappuccino",
        image: "cappuccino.jpg",
        category: "hot-coffee",
        price: 250,
        description: "Espresso with steamed milk and thick foam.",
        taste: "Creamy and balanced",
        preparation: "Combine espresso with steamed milk and milk foam.",
        ingredients: "30ml espresso, 30ml steamed milk, 30ml milk foam",
        temperature: "Hot",
        strength: "Medium",
        allergens: "Milk"
    },
    {
        name: "Latte",
        image: "latte.jpg",
        category: "hot-coffee",
        price: 280,
        description: "Smooth espresso with plenty of steamed milk.",
        taste: "Mild and creamy",
        preparation: "Pour steamed milk over espresso and finish with light foam.",
        ingredients: "30ml espresso, 150ml steamed milk, light foam",
        temperature: "Hot",
        strength: "Mild",
        allergens: "Milk"
    },
    {
        name: "Mocha",
        image: "mocha.jpg",
        category: "hot-coffee",
        price: 320,
        description: "A combination of espresso, chocolate and milk.",
        taste: "Sweet and chocolatey",
        preparation: "Mix chocolate sauce with espresso and add steamed milk.",
        ingredients: "30ml espresso, 150ml milk, 20ml chocolate sauce",
        temperature: "Hot",
        strength: "Mild",
        allergens: "Milk; chocolate may contain soy"
    },
    {
        name: "Flat White",
        image: "flat-white.jpg",
        category: "hot-coffee",
        price: 280,
        description: "Espresso topped with silky microfoam milk.",
        taste: "Rich and velvety",
        preparation: "Pour finely textured steamed milk over a double espresso.",
        ingredients: "60ml espresso, 120ml steamed milk",
        temperature: "Hot",
        strength: "Strong",
        allergens: "Milk"
    },
    {
        name: "Macchiato",
        image: "macchiato.jpg",
        category: "hot-coffee",
        price: 200,
        description: "Espresso marked with a small amount of milk foam.",
        taste: "Intense with a creamy finish",
        preparation: "Top a freshly brewed espresso with a spoonful of foam.",
        ingredients: "30ml espresso, 10ml milk foam",
        temperature: "Hot",
        strength: "Strong",
        allergens: "Milk"
    },
    {
        name: "Cortado",
        image: "cortado.jpg",
        category: "hot-coffee",
        price: 240,
        description: "Espresso balanced with an equal amount of warm milk.",
        taste: "Balanced and smooth",
        preparation: "Combine espresso with lightly steamed milk.",
        ingredients: "60ml espresso, 60ml steamed milk",
        temperature: "Hot",
        strength: "Strong",
        allergens: "Milk"
    },
    {
        name: "Iced Americano",
        image: "iced-americano.jpg",
        category: "cold-coffee",
        price: 220,
        description: "Refreshing espresso served with cold water and ice.",
        taste: "Bold and refreshing",
        preparation: "Pour espresso over cold water and ice.",
        ingredients: "60ml espresso, 150ml water, ice",
        temperature: "Cold",
        strength: "Medium",
        allergens: "None in the standard recipe"
    },
    {
        name: "Iced Cappuccino",
        image: "iced-cappuccino.jpg",
        category: "cold-coffee",
        price: 300,
        description: "Chilled espresso with milk and cold foam.",
        taste: "Creamy and refreshing",
        preparation: "Combine espresso, cold milk and ice, then add cold foam.",
        ingredients: "60ml espresso, 90ml milk, 30ml foam, ice",
        temperature: "Cold",
        strength: "Medium",
        allergens: "Milk"
    },
    {
        name: "Iced Latte",
        image: "iced-latte.jpg",
        category: "cold-coffee",
        price: 300,
        description: "Espresso combined with chilled milk and ice.",
        taste: "Smooth and milky",
        preparation: "Add cold milk and espresso to a glass filled with ice.",
        ingredients: "60ml espresso, 180ml milk, ice",
        temperature: "Cold",
        strength: "Mild",
        allergens: "Milk"
    },
    {
        name: "Iced Mocha",
        image: "iced-mocha.jpg",
        category: "cold-coffee",
        price: 350,
        description: "A chilled blend of espresso, chocolate and milk.",
        taste: "Sweet and rich",
        preparation: "Mix espresso with chocolate sauce, cold milk and ice.",
        ingredients: "60ml espresso, 150ml milk, 25ml chocolate sauce, ice",
        temperature: "Cold",
        strength: "Medium",
        allergens: "Milk; chocolate may contain soy"
    },
    {
        name: "Cold Brew",
        image: "cold-brew.jpg",
        category: "cold-coffee",
        price: 280,
        description: "Coffee slowly brewed using cold water.",
        taste: "Smooth and mellow",
        preparation: "Steep coarse coffee grounds in cold water for 12-18 hours and filter.",
        ingredients: "25g ground coffee, 250ml water, ice",
        temperature: "Cold",
        strength: "Medium",
        allergens: "None in the standard recipe"
    
        
    
        
    }
];

// Food menu data

const foods = [
    {
        name: "Grilled Sandwich",
        image: "sandwich.jpg",
        price: 350,
        description: "Grilled bread filled with vegetables and cheese."
    },
    {
        name: "Chocolate Brownie",
        image: "brownie.jpg",
        price: 250,
        description: "Rich and fudgy chocolate brownie."
    }
];

// Generate coffee cards

coffees.forEach(function (coffee) {
    const container = document.getElementById(coffee.category);

    container.innerHTML += `
        <div class="menu-card">
            <img src="images/${coffee.image}"
                 alt="${coffee.name}" loading="lazy">

            <h3>${coffee.name}</h3>

            <p>${coffee.description}</p>

            <span>Rs. ${coffee.price}</span>

            <details class="coffee-details">
                <summary>View Details</summary>

                <div class="details-content">
                    <p><strong>Taste:</strong> ${coffee.taste}</p>
                    <p><strong>Preparation:</strong> ${coffee.preparation}</p>
                    <p><strong>Ingredients:</strong> ${coffee.ingredients}</p>
                    <p><strong>Temperature:</strong> ${coffee.temperature}</p>
                    <p><strong>Strength:</strong> ${coffee.strength}</p>
                    <p><strong>Allergens:</strong> ${coffee.allergens}</p>
                </div>
            </details>
        </div>
    `;
});

// Generate food cards

foods.forEach(function (food) {
    document.getElementById("food").innerHTML += `
        <div class="menu-card">
            <img src="images/${food.image}"
                 alt="${food.name}" loading="lazy">

            <h3>${food.name}</h3>
            <p>${food.description}</p>
            <span>Rs. ${food.price}</span>
        </div>
    `;
});
