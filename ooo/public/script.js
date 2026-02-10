// ============================================
// MENU DATA
// ============================================
// Easy to update - just modify this object!

const menuData = [
    // APPETIZERS
    {
        id: 1,
        name: "Bruschetta al Tartufo",
        category: "appetizers",
        price: 14.99,
        description: "Crispy toasted bread with truffle-infused ricotta and fresh herbs",
        image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=400&h=300&fit=crop",
        calories: 240,
        labels: ["vegan"],
        ingredients: ["Bread", "Truffle oil", "Ricotta cheese", "Basil", "Garlic", "Olive oil"]
    },
    {
        id: 2,
        name: "Shrimp Tempura",
        category: "appetizers",
        price: 16.99,
        description: "Light and crispy tempura shrimp with ponzu and sriracha aioli",
        image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop",
        calories: 310,
        labels: ["spicy"],
        ingredients: ["Shrimp", "Flour", "Egg", "Water", "Ponzu sauce", "Sriracha", "Mayonnaise"]
    },
    {
        id: 3,
        name: "Mediterranean Platter",
        category: "appetizers",
        price: 18.99,
        description: "Hummus, baba ganoush, feta cheese, olives, and warm pita bread",
        image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=400&h=300&fit=crop",
        calories: 380,
        labels: ["halal", "vegan"],
        ingredients: ["Chickpeas", "Eggplant", "Feta cheese", "Olives", "Pita bread", "Tahini", "Lemon", "Garlic"]
    },
    {
        id: 4,
        name: "Spicy Chicken Wings",
        category: "appetizers",
        price: 13.99,
        description: "Crispy wings tossed in Thai chili sauce with sesame seeds",
        image: "https://images.unsplash.com/photo-1626082927389-6cd097cfd330?w=400&h=300&fit=crop",
        calories: 420,
        labels: ["spicy"],
        ingredients: ["Chicken wings", "Thai chili sauce", "Sesame seeds", "Garlic", "Ginger", "Lime"]
    },
    {
        id: 5,
        name: "Crab Cakes",
        category: "appetizers",
        price: 15.99,
        description: "Pan-fried crab cakes with Old Bay seasoning and tartar sauce",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
        calories: 350,
        labels: ["halal"],
        ingredients: ["Crab meat", "Breadcrumbs", "Egg", "Old Bay seasoning", "Mayonnaise", "Lemon", "Worcestershire sauce"]
    },
    {
        id: 6,
        name: "Calamari Fritti",
        category: "appetizers",
        price: 14.99,
        description: "Tender squid rings fried until golden with marinara sauce",
        image: "https://images.unsplash.com/photo-1626082927389-6cd097cfd330?w=400&h=300&fit=crop",
        calories: 280,
        labels: [],
        ingredients: ["Squid", "Flour", "Salt", "Pepper", "Oil", "Marinara sauce", "Lemon"]
    },

    // MAIN COURSES
    {
        id: 7,
        name: "Pan-Seared Salmon",
        category: "mains",
        price: 32.99,
        description: "Fresh Atlantic salmon with lemon butter sauce and seasonal vegetables",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
        calories: 520,
        labels: ["halal"],
        ingredients: ["Atlantic salmon", "Butter", "Lemon", "Asparagus", "Carrots", "Dill", "Salt", "Pepper"]
    },
    {
        id: 8,
        name: "Wagyu Beef Steak",
        category: "mains",
        price: 58.99,
        description: "Premium A5 Japanese Wagyu with truffle mashed potatoes and asparagus",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
        calories: 680,
        labels: [],
        ingredients: ["A5 Wagyu beef", "Potatoes", "Truffle oil", "Butter", "Asparagus", "Garlic", "Sea salt"]
    },
    {
        id: 9,
        name: "Mushroom Risotto",
        category: "mains",
        price: 24.99,
        description: "Creamy arborio rice with wild mushrooms, parmesan, and fresh truffles",
        image: "https://images.unsplash.com/photo-1476124369162-f4978a46a928?w=400&h=300&fit=crop",
        calories: 450,
        labels: ["vegan"],
        ingredients: ["Arborio rice", "Wild mushrooms", "Parmesan cheese", "Truffle oil", "White wine", "Onion", "Garlic", "Vegetable broth"]
    },
    {
        id: 10,
        name: "Thai Red Curry Chicken",
        category: "mains",
        price: 26.99,
        description: "Chicken in aromatic red curry paste with coconut milk and fresh basil",
        image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e4e31?w=400&h=300&fit=crop",
        calories: 580,
        labels: ["spicy", "halal"],
        ingredients: ["Chicken breast", "Red curry paste", "Coconut milk", "Thai basil", "Bell peppers", "Lime", "Fish sauce", "Garlic"]
    },
    {
        id: 11,
        name: "Eggplant Parmesan",
        category: "mains",
        price: 22.99,
        description: "Layers of roasted eggplant, fresh mozzarella, and marinara sauce",
        image: "https://images.unsplash.com/photo-1504674900967-db51235f1d14?w=400&h=300&fit=crop",
        calories: 420,
        labels: ["vegan"],
        ingredients: ["Eggplant", "Mozzarella cheese", "Parmesan cheese", "Marinara sauce", "Breadcrumbs", "Egg", "Olive oil", "Basil"]
    },
    {
        id: 12,
        name: "Grilled Branzino",
        category: "mains",
        price: 35.99,
        description: "Whole Mediterranean sea bass with herbs and lemon",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
        calories: 420,
        labels: ["halal"],
        ingredients: ["Branzino fish", "Lemon", "Rosemary", "Thyme", "Garlic", "Olive oil", "Sea salt", "Fennel"]
    },
    {
        id: 13,
        name: "Filet Mignon",
        category: "mains",
        price: 48.99,
        description: "Tender beef filet with red wine reduction and roasted vegetables",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
        calories: 620,
        labels: [],
        ingredients: ["Beef filet", "Red wine", "Beef stock", "Butter", "Potatoes", "Carrots", "Garlic", "Thyme"]
    },
    {
        id: 14,
        name: "Lobster Ravioli",
        category: "mains",
        price: 38.99,
        description: "Handmade ravioli filled with lobster and ricotta in saffron cream sauce",
        image: "https://images.unsplash.com/photo-1504674900967-db51235f1d14?w=400&h=300&fit=crop",
        calories: 580,
        labels: [],
        ingredients: ["Pasta dough", "Lobster meat", "Ricotta cheese", "Egg", "Saffron", "Cream", "Butter", "Lemon", "Parmesan"]
    },
    {
        id: 15,
        name: "Duck Confit",
        category: "mains",
        price: 41.99,
        description: "Slow-cooked duck leg with potatoes and cherry gastrique",
        image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e4e31?w=400&h=300&fit=crop",
        calories: 650,
        labels: [],
        ingredients: ["Duck leg", "Duck fat", "Potatoes", "Onion", "Garlic", "Thyme", "Cherry vinegar", "Brown sugar"]
    },
    {
        id: 16,
        name: "Vegetable Wellington",
        category: "mains",
        price: 28.99,
        description: "Roasted vegetables wrapped in puff pastry with mushroom duxelles",
        image: "https://images.unsplash.com/photo-1504674900967-db51235f1d14?w=400&h=300&fit=crop",
        calories: 480,
        labels: ["vegan"],
        ingredients: ["Puff pastry", "Mushrooms", "Zucchini", "Carrots", "Spinach", "Garlic", "Shallots", "Thyme", "Egg"]
    },

    // DRINKS
    {
        id: 17,
        name: "Freshly Squeezed Orange Juice",
        category: "drinks",
        price: 6.99,
        description: "Cold-pressed orange juice with a hint of mint",
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop",
        calories: 120,
        labels: ["vegan"],
        ingredients: ["Oranges", "Mint leaves"]
    },
    {
        id: 18,
        name: "Spicy Bloody Mary",
        category: "drinks",
        price: 12.99,
        description: "Vodka, tomato juice, hot sauce, and fresh vegetables",
        image: "https://images.unsplash.com/photo-1608270861620-7191c99a1eb9?w=400&h=300&fit=crop",
        calories: 150,
        labels: ["spicy"],
        ingredients: ["Vodka", "Tomato juice", "Hot sauce", "Celery", "Lemon juice", "Worcestershire sauce", "Black pepper"]
    },
    {
        id: 19,
        name: "Matcha Latte",
        category: "drinks",
        price: 8.99,
        description: "Creamy matcha green tea with steamed milk and foam",
        image: "https://images.unsplash.com/photo-1577968345615-db4ee969fb25?w=400&h=300&fit=crop",
        calories: 180,
        labels: ["vegan"],
        ingredients: ["Matcha powder", "Milk", "Honey", "Water"]
    },
    {
        id: 20,
        name: "Craft Beer Selection",
        category: "drinks",
        price: 7.99,
        description: "Rotating selection of local craft beers on tap",
        image: "https://images.unsplash.com/photo-1608270861620-7191c99a1eb9?w=400&h=300&fit=crop",
        calories: 200,
        labels: [],
        ingredients: ["Malt", "Hops", "Water", "Yeast"]
    },
    {
        id: 21,
        name: "Mojito",
        category: "drinks",
        price: 11.99,
        description: "Fresh mint, lime juice, rum, and soda water",
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop",
        calories: 140,
        labels: ["vegan"],
        ingredients: ["Rum", "Mint leaves", "Lime", "Sugar", "Soda water", "Ice"]
    },
    {
        id: 22,
        name: "Espresso Martini",
        category: "drinks",
        price: 13.99,
        description: "Vodka, coffee liqueur, and fresh espresso",
        image: "https://images.unsplash.com/photo-1608270861620-7191c99a1eb9?w=400&h=300&fit=crop",
        calories: 180,
        labels: [],
        ingredients: ["Vodka", "Coffee liqueur", "Espresso", "Sugar syrup"]
    },
    {
        id: 23,
        name: "Mango Lassi",
        category: "drinks",
        price: 7.99,
        description: "Traditional Indian yogurt drink with fresh mango",
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop",
        calories: 160,
        labels: ["vegan"],
        ingredients: ["Yogurt", "Mango puree", "Cardamom", "Honey", "Milk"]
    },
    {
        id: 24,
        name: "Iced Chamomile Tea",
        category: "drinks",
        price: 5.99,
        description: "Soothing chamomile tea served over ice with honey",
        image: "https://images.unsplash.com/photo-1577968345615-db4ee969fb25?w=400&h=300&fit=crop",
        calories: 60,
        labels: ["vegan"],
        ingredients: ["Chamomile flowers", "Water", "Honey", "Lemon", "Ice"]
    },

    // DESSERTS
    {
        id: 25,
        name: "Chocolate Lava Cake",
        category: "desserts",
        price: 10.99,
        description: "Warm dark chocolate cake with molten center and vanilla ice cream",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
        calories: 420,
        labels: ["vegan"],
        ingredients: ["Dark chocolate", "Butter", "Egg", "Flour", "Sugar", "Vanilla", "Ice cream"]
    },
    {
        id: 26,
        name: "Tiramisu",
        category: "desserts",
        price: 9.99,
        description: "Classic Italian dessert with mascarpone, espresso, and cocoa powder",
        image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=400&h=300&fit=crop",
        calories: 380,
        labels: [],
        ingredients: ["Mascarpone cheese", "Espresso", "Ladyfinger biscuits", "Cocoa powder", "Egg yolk", "Sugar", "Marsala wine"]
    },
    {
        id: 27,
        name: "Strawberry Cheesecake",
        category: "desserts",
        price: 11.99,
        description: "Creamy cheesecake with fresh strawberry compote and graham cracker crust",
        image: "https://images.unsplash.com/photo-1594080360610-b82b2d1e8a68?w=400&h=300&fit=crop",
        calories: 450,
        labels: ["vegan"],
        ingredients: ["Cream cheese", "Graham crackers", "Butter", "Strawberries", "Sugar", "Egg", "Vanilla"]
    },
    {
        id: 28,
        name: "Pistachio Panna Cotta",
        category: "desserts",
        price: 12.99,
        description: "Silky pistachio-infused panna cotta with raspberry coulis",
        image: "https://images.unsplash.com/photo-1577968345615-db4ee969fb25?w=400&h=300&fit=crop",
        calories: 320,
        labels: ["vegan"],
        ingredients: ["Cream", "Pistachio paste", "Gelatin", "Sugar", "Raspberries", "Egg white"]
    },
    {
        id: 29,
        name: "Crème Brûlée",
        category: "desserts",
        price: 10.99,
        description: "Silky custard with caramelized sugar crust",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
        calories: 380,
        labels: [],
        ingredients: ["Heavy cream", "Egg yolk", "Sugar", "Vanilla", "Salt"]
    },
    {
        id: 30,
        name: "Lemon Tart",
        category: "desserts",
        price: 10.99,
        description: "Tangy lemon curd in a buttery pastry shell",
        image: "https://images.unsplash.com/photo-1594080360610-b82b2d1e8a68?w=400&h=300&fit=crop",
        calories: 350,
        labels: ["vegan"],
        ingredients: ["Pastry dough", "Lemon juice", "Lemon zest", "Egg", "Sugar", "Butter"]
    },
    {
        id: 31,
        name: "Chocolate Mousse",
        category: "desserts",
        price: 9.99,
        description: "Light and airy dark chocolate mousse with whipped cream",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
        calories: 310,
        labels: ["vegan"],
        ingredients: ["Dark chocolate", "Egg white", "Sugar", "Cream", "Cocoa powder", "Vanilla"]
    },
    {
        id: 32,
        name: "Mango Sorbet",
        category: "desserts",
        price: 8.99,
        description: "Refreshing frozen mango dessert",
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop",
        calories: 180,
        labels: ["vegan"],
        ingredients: ["Mango puree", "Water", "Sugar", "Lime juice"]
    }
];

// ============================================
// DOM ELEMENTS
// ============================================

const menuGrid = document.getElementById("menuGrid");
const skeletonContainer = document.getElementById("skeletonContainer");
const searchInput = document.getElementById("searchInput");
const categoryButtons = document.querySelectorAll(".category-btn");
const themeToggle = document.querySelector(".theme-toggle");
const scrollToTopBtn = document.getElementById("scrollToTop");
const noResultsDiv = document.getElementById("noResults");

let currentCategory = "all";
let currentSearchTerm = "";

// Modal elements
let modalElement = null;
let modalOverlay = null;

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener("DOMContentLoaded", () => {
    // Initialize theme from localStorage
    initializeTheme();
    
    // Simulate loading delay for skeleton loaders
    setTimeout(() => {
        skeletonContainer.classList.add("hidden");
        renderMenu();
    }, 500);
    
    // Event listeners
    searchInput.addEventListener("input", debounce(handleSearch, 300));
    categoryButtons.forEach(btn => {
        btn.addEventListener("click", handleCategoryChange);
    });
    themeToggle.addEventListener("click", toggleTheme);
    window.addEventListener("scroll", handleScrollButton);
    
    // Lazy load images
    if ("IntersectionObserver" in window) {
        lazyLoadImages();
    }
});

// ============================================
// THEME TOGGLE
// ============================================

function initializeTheme() {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        updateThemeIcon();
    }
}

function toggleTheme() {
    document.body.classList.toggle("dark-mode");
    const isDarkMode = document.body.classList.contains("dark-mode");
    localStorage.setItem("theme", isDarkMode ? "dark" : "light");
    updateThemeIcon();
}

function updateThemeIcon() {
    const isDarkMode = document.body.classList.contains("dark-mode");
    themeToggle.querySelector(".theme-icon").textContent = isDarkMode ? "☀️" : "🌙";
}

// ============================================
// SEARCH FUNCTIONALITY
// ============================================

function handleSearch(e) {
    currentSearchTerm = e.target.value.toLowerCase();
    filterMenu();
}

// Debounce function to improve performance
function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}

// ============================================
// CATEGORY FILTERING
// ============================================

function handleCategoryChange(e) {
    const previousActive = document.querySelector(".category-btn.active");
    previousActive.classList.remove("active");
    previousActive.setAttribute("aria-pressed", "false");
    
    e.target.classList.add("active");
    e.target.setAttribute("aria-pressed", "true");
    
    currentCategory = e.target.dataset.category;
    filterMenu();
}

// ============================================
// MENU FILTERING & RENDERING
// ============================================

function filterMenu() {
    let filteredItems = menuData;
    
    // Filter by category
    if (currentCategory !== "all") {
        filteredItems = filteredItems.filter(item => item.category === currentCategory);
    }
    
    // Filter by search term
    if (currentSearchTerm) {
        filteredItems = filteredItems.filter(item => {
            const searchableText = `${item.name} ${item.description}`.toLowerCase();
            return searchableText.includes(currentSearchTerm);
        });
    }
    
    // Show/hide no results message
    if (filteredItems.length === 0) {
        menuGrid.classList.add("hidden");
        noResultsDiv.classList.remove("hidden");
    } else {
        menuGrid.classList.remove("hidden");
        noResultsDiv.classList.add("hidden");
        renderFilteredMenu(filteredItems);
    }
}

function renderMenu() {
    renderFilteredMenu(menuData);
}

function renderFilteredMenu(items) {
    menuGrid.innerHTML = items.map(item => createMenuCard(item)).join("");
    
    // Re-apply lazy loading
    if ("IntersectionObserver" in window) {
        lazyLoadImages();
    }
    
    // Add click handlers to menu cards
    const menuCards = document.querySelectorAll(".menu-card");
    menuCards.forEach(card => {
        card.addEventListener("click", () => {
            const itemId = parseInt(card.dataset.id);
            const item = menuData.find(m => m.id === itemId);
            if (item) {
                showIngredientsModal(item);
            }
        });
        // Make cards focusable for keyboard navigation
        card.style.cursor = "pointer";
        card.setAttribute("role", "button");
        card.setAttribute("tabindex", "0");
        card.addEventListener("keypress", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                card.click();
            }
        });
    });
}

// ============================================
// MENU CARD CREATION
// ============================================

function createMenuCard(item) {
    const labelsHTML = item.labels
        .map(label => `<span class="label label-${label}">${label}</span>`)
        .join("");
    
    const caloriesHTML = item.calories 
        ? `<div class="card-calories">${item.calories} kcal</div>` 
        : "";
    
    return `
        <div class="menu-card" data-id="${item.id}">
            <div class="card-image">
                <img 
                    src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%23e0e0e0' width='400' height='300'/%3E%3C/svg%3E"
                    data-src="${item.image}" 
                    alt="${item.name}"
                    loading="lazy"
                    onerror="this.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop'"
                >
            </div>
            <div class="card-content">
                <div class="card-labels">
                    ${labelsHTML}
                </div>
                <h3 class="card-title">${item.name}</h3>
                <p class="card-description">${item.description}</p>
                <div class="card-meta">
                    <div class="card-price">$${item.price.toFixed(2)}</div>
                    ${caloriesHTML}
                </div>
            </div>
        </div>
    `;
}

// ============================================
// LAZY LOADING IMAGES
// ============================================

function lazyLoadImages() {
    const images = document.querySelectorAll("img[data-src]");
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute("data-src");
                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: "50px"
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// ============================================
// SCROLL TO TOP BUTTON
// ============================================

function handleScrollButton() {
    if (window.scrollY > 300) {
        scrollToTopBtn.classList.remove("hidden");
    } else {
        scrollToTopBtn.classList.add("hidden");
    }
}

scrollToTopBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// ============================================
// ACCESSIBILITY & KEYBOARD SUPPORT
// ============================================

// Allow Enter key on category buttons
categoryButtons.forEach(btn => {
    btn.addEventListener("keypress", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            btn.click();
        }
    });
});

// ============================================
// MODAL FUNCTIONALITY
// ============================================

function showIngredientsModal(item) {
    // Create modal overlay
    modalOverlay = document.createElement("div");
    modalOverlay.classList.add("modal-overlay");
    document.body.appendChild(modalOverlay);
    
    // Create modal element
    modalElement = document.createElement("div");
    modalElement.classList.add("modal");
    modalElement.innerHTML = `
        <div class="modal-content">
            <h2>${item.name}</h2>
            <ul>
                ${item.ingredients.map(ingredient => `<li>${ingredient}</li>`).join("")}
            </ul>
            <button class="modal-close-btn">Close</button>
        </div>
    `;
    document.body.appendChild(modalElement);
    
    // Close modal on click
    modalOverlay.addEventListener("click", closeModal);
    modalElement.querySelector(".modal-close-btn").addEventListener("click", closeModal);
    
    // Close modal on Escape key press
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeModal();
        }
    });
}

function closeModal() {
    if (modalElement) {
        document.body.removeChild(modalElement);
        modalElement = null;
    }
    if (modalOverlay) {
        document.body.removeChild(modalOverlay);
        modalOverlay = null;
    }
}

// ============================================
// ADMIN NOTE: HOW TO UPDATE THE MENU
// ============================================
/*
To add, remove, or update menu items:

1. Find the menuData object at the top of this file
2. To ADD an item, create a new object with these properties:
   {
       id: (unique number),
       name: "Item Name",
       category: "appetizers" | "mains" | "drinks" | "desserts",
       price: 99.99,
       description: "Brief description",
       image: "https://image-url.jpg",
       calories: 000,
       labels: ["vegan"] | ["spicy"] | ["halal"] | (combination),
       ingredients: ["Ingredient 1", "Ingredient 2", "Ingredient 3"]
   }

3. To REMOVE an item, delete the entire object

4. To UPDATE an item, modify the existing object

5. IMPORTANT: Always include the "ingredients" array so customers can check for allergens!

6. The menu will automatically update on page load!
*/
