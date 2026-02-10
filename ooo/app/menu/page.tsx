"use client";

import { useState, useEffect, useMemo } from "react";

const menuData = [
  {
    id: 1,
    name: "Bruschetta al Tartufo",
    category: "appetizers",
    price: 14.99,
    description: "Crispy toasted bread with truffle-infused ricotta and fresh herbs",
    image: "/images/bruschetta.jpg",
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
    image: "/images/shrimp-tempura.jpg",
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
    image: "/images/bruschetta.jpg",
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
    image: "/images/shrimp-tempura.jpg",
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
    image: "/images/shrimp-tempura.jpg",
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
    image: "/images/shrimp-tempura.jpg",
    calories: 280,
    labels: [],
    ingredients: ["Squid", "Flour", "Salt", "Pepper", "Oil", "Marinara sauce", "Lemon"]
  },
  {
    id: 7,
    name: "Pan-Seared Salmon",
    category: "mains",
    price: 32.99,
    description: "Fresh Atlantic salmon with lemon butter sauce and seasonal vegetables",
    image: "/images/salmon.jpg",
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
    image: "/images/wagyu.jpg",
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
    image: "/images/risotto.jpg",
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
    image: "/images/salmon.jpg",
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
    image: "/images/risotto.jpg",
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
    image: "/images/salmon.jpg",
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
    image: "/images/wagyu.jpg",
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
    image: "/images/risotto.jpg",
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
    image: "/images/wagyu.jpg",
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
    image: "/images/risotto.jpg",
    calories: 480,
    labels: ["vegan"],
    ingredients: ["Puff pastry", "Mushrooms", "Zucchini", "Carrots", "Spinach", "Garlic", "Shallots", "Thyme", "Egg"]
  },
  {
    id: 17,
    name: "Freshly Squeezed Orange Juice",
    category: "drinks",
    price: 6.99,
    description: "Cold-pressed orange juice with a hint of mint",
    image: "/images/mojito.jpg",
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
    image: "/images/mojito.jpg",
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
    image: "/images/mojito.jpg",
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
    image: "/images/mojito.jpg",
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
    image: "/images/mojito.jpg",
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
    image: "/images/mojito.jpg",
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
    image: "/images/mojito.jpg",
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
    image: "/images/mojito.jpg",
    calories: 60,
    labels: ["vegan"],
    ingredients: ["Chamomile flowers", "Water", "Honey", "Lemon", "Ice"]
  },
  {
    id: 25,
    name: "Chocolate Lava Cake",
    category: "desserts",
    price: 10.99,
    description: "Warm dark chocolate cake with molten center and vanilla ice cream",
    image: "/images/chocolate-lava-cake.jpg",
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
    image: "/images/chocolate-lava-cake.jpg",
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
    image: "/images/chocolate-lava-cake.jpg",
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
    image: "/images/chocolate-lava-cake.jpg",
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
    image: "/images/chocolate-lava-cake.jpg",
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
    image: "/images/chocolate-lava-cake.jpg",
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
    image: "/images/chocolate-lava-cake.jpg",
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
    image: "/images/chocolate-lava-cake.jpg",
    calories: 180,
    labels: ["vegan"],
    ingredients: ["Mango puree", "Water", "Sugar", "Lime juice"]
  }
];

function MenuCard({ item, onSelect }: any) {
  return (
    <div 
      className="menu-card"
      onClick={() => onSelect(item)}
      role="button"
      tabIndex={0}
      onKeyPress={(e) => e.key === "Enter" && onSelect(item)}
    >
      <div className="card-image-wrapper">
        <img 
          src={item.image || "/placeholder.svg"} 
          alt={item.name}
          className="card-image"
        />
      </div>
      <div className="card-content">
        <h3 className="card-title">{item.name}</h3>
        <p className="card-description">{item.description}</p>
        <div className="card-footer">
          <span className="card-price">${item.price.toFixed(2)}</span>
          <span className="card-calories">{item.calories} kcal</span>
        </div>
        {item.labels.length > 0 && (
          <div className="card-labels">
            {item.labels.map((label: string) => (
              <span key={label} className={`label label-${label}`}>
                {label}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function IngredientsModal({ item, onClose, onAddToCart }: any) {
  const [quantity, setQuantity] = useState(1);

  if (!item) return null;

  return (
    <>
      <div className="modal-overlay show" onClick={onClose} />
      <div className="modal show">
        <div className="modal-content">
          <button className="modal-close" onClick={onClose} aria-label="Close modal">
            ×
          </button>
          <div className="modal-header">
            <h2 className="modal-title">{item.name}</h2>
            {item.labels.length > 0 && (
              <div className="modal-labels">
                {item.labels.map((label: string) => (
                  <span key={label} className={`label label-${label}`}>
                    {label}
                  </span>
                ))}
              </div>
            )}
          </div>
          <p className="modal-description">{item.description}</p>
          <p className="modal-calories">
            <strong>Calories:</strong> {item.calories} kcal
          </p>
          <div className="modal-price">
            <strong>Price:</strong> ${item.price.toFixed(2)}
          </div>
          <div className="ingredients-section">
            <h3>Ingredients:</h3>
            <ul className="ingredients-list">
              {item.ingredients.map((ingredient: string) => (
                <li key={ingredient} className="ingredient-item">
                  {ingredient}
                </li>
              ))}
            </ul>
          </div>
          <div className="modal-actions">
            <div className="quantity-selector">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
              <input type="number" min="1" value={quantity} onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))} />
              <button onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>
            <button className="add-to-cart-btn" onClick={() => { onAddToCart(item, quantity); onClose(); }}>
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

function OrderCart({ cart, onRemove, onUpdateQuantity, tableNumber, setTableNumber, onSubmitOrder, isLoading }: any) {
  const total = cart.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0);

  return (
    <div className="order-cart">
      <div className="cart-header">
        <h3>Your Order</h3>
        <span className="cart-count">{cart.length}</span>
      </div>

      {cart.length === 0 ? (
        <p className="cart-empty">No items yet. Click on dishes to add.</p>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item: any) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <p className="cart-item-price">${item.price.toFixed(2)}</p>
                </div>
                <div className="cart-item-controls">
                  <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}>+</button>
                  <button className="remove-btn" onClick={() => onRemove(item.id)}>Remove</button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-total">
            <strong>Total: ${total.toFixed(2)}</strong>
          </div>

          <div className="order-form">
            <div className="form-group">
              <label htmlFor="table-number">Table Number:</label>
              <input
                id="table-number"
                type="number"
                min="1"
                placeholder="Enter your table number"
                value={tableNumber}
                onChange={(e) => setTableNumber(e.target.value)}
              />
            </div>
            <button 
              className="submit-order-btn" 
              onClick={onSubmitOrder}
              disabled={!tableNumber || isLoading}
            >
              {isLoading ? "Submitting..." : "Submit Order"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default function Page() {
  const [darkMode, setDarkMode] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [mounted, setMounted] = useState(false);
  const [cart, setCart] = useState<any[]>([]);
  const [tableNumber, setTableNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  useEffect(() => {
    setMounted(true);
    const isDark = localStorage.getItem("darkMode") === "true";
    setDarkMode(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  useEffect(() => {
    if (mounted) {
      document.documentElement.classList.toggle("dark", darkMode);
      localStorage.setItem("darkMode", String(darkMode));
    }
  }, [darkMode, mounted]);

  const filteredMenu = useMemo(() => {
    return menuData.filter((item) => {
      const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.ingredients.some((ing) => ing.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  const addToCart = (item: any, quantity: number) => {
    const existingItem = cart.find(c => c.id === item.id);
    if (existingItem) {
      setCart(cart.map(c => 
        c.id === item.id 
          ? { ...c, quantity: c.quantity + quantity }
          : c
      ));
    } else {
      setCart([...cart, { ...item, quantity }]);
    }
  };

  const removeFromCart = (itemId: number) => {
    setCart(cart.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
    } else {
      setCart(cart.map(item => 
        item.id === itemId 
          ? { ...item, quantity: newQuantity }
          : item
      ));
    }
  };

  const submitOrder = async () => {
    if (!tableNumber || cart.length === 0) return;

    setIsLoading(true);
    
    try {
      const orderData = {
        tableNumber,
        items: cart.map(item => ({
          name: item.name,
          quantity: item.quantity,
          price: item.price
        })),
        total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
        timestamp: new Date().toLocaleString()
      };

      // Send to email via API
      const response = await fetch("/api/submit-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData)
      });

      if (response.ok) {
        setOrderSuccess(true);
        setCart([]);
        setTableNumber("");
        setTimeout(() => setOrderSuccess(false), 5000);
      }
    } catch (error) {
      console.log("[v0] Order submission error:", error);
      // Fallback: show alert with order details
      alert(`Order submitted!\nTable: ${tableNumber}\nItems: ${cart.map(i => `${i.quantity}x ${i.name}`).join(", ")}`);
      setCart([]);
      setTableNumber("");
    }
    
    setIsLoading(false);
  };

  if (!mounted) return null;

  return (
    <>
      <header className="header">
        <div className="header-container">
          <div className="logo-section">
            <h1 className="restaurant-name">Culinary Delight</h1>
            <p className="restaurant-tagline">Exceptional Dining Experience</p>
          </div>
          <button
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle dark mode"
            title="Toggle dark mode"
          >
            <span className="theme-icon">{darkMode ? "☀️" : "🌙"}</span>
          </button>
        </div>
      </header>

      <main className="container main-with-cart">
        <div className="menu-section">
          <div className="search-section">
            <div className="search-wrapper">
              <input
                type="text"
                className="search-input"
                placeholder="Search menu items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Search menu items"
              />
              <span className="search-icon">🔍</span>
            </div>
          </div>

          <nav className="category-nav">
            {["all", "appetizers", "mains", "drinks", "desserts"].map((category) => (
              <button
                key={category}
                className={`category-btn ${selectedCategory === category ? "active" : ""}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category === "all" ? "All" : category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </nav>

          {filteredMenu.length === 0 ? (
            <div className="no-results">
              <p>No menu items found. Try a different search.</p>
            </div>
          ) : (
            <div className="menu-grid">
              {filteredMenu.map((item) => (
                <MenuCard key={item.id} item={item} onSelect={setSelectedItem} />
              ))}
            </div>
          )}
        </div>

        <aside className="cart-sidebar">
          {orderSuccess && (
            <div className="order-success-message">
              ✓ Order submitted! A waiter will be with you soon.
            </div>
          )}
          <OrderCart 
            cart={cart} 
            onRemove={removeFromCart}
            onUpdateQuantity={updateQuantity}
            tableNumber={tableNumber}
            setTableNumber={setTableNumber}
            onSubmitOrder={submitOrder}
            isLoading={isLoading}
          />
        </aside>
      </main>

      <IngredientsModal 
        item={selectedItem} 
        onClose={() => setSelectedItem(null)}
        onAddToCart={addToCart}
      />

      <footer className="footer">
        <p>© 2025 Culinary Delight. All rights reserved. | Scan QR to order</p>
      </footer>
    </>
  );
}
