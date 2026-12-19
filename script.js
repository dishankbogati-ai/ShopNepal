
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 2500,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 3500,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 3,
        name: "Laptop",
        price: 85000,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
    },
    {
        id: 4,
        name: "Running Shoes",
        price: 4500,
        category: "Shoes",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 5,
        name: "Men's T-Shirt",
        price: 1800,
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    },
    {
        id: 6,
        name: "Backpack",
        price: 2200,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    }
];

let cart = JSON.parse(localStorage.getItem("shopCart")) || [];

function displayProducts(items) {
    const productList = document.getElementById("product-list");

    productList.innerHTML = "";

    items.forEach(product => {
        productList.innerHTML += `
            <div class="product">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>Rs. ${product.price}</p>
                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

function filterCategory(category) {
    if (category === "All") {
        displayProducts(products);
    } else {
        const filtered = products.filter(
            product => product.category === category
        );
        displayProducts(filtered);
    }
}

function searchProducts() {
    const searchValue = document
        .getElementById("search")
        .value.toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(searchValue)
    );

    displayProducts(filtered);
}

function addToCart(productId) {
    const product = products.find(item => item.id === productId);

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity = (existingItem.quantity || 1) + 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("shopCart", JSON.stringify(cart));

    alert("Product added to cart!");
}

function showCart() {
    window.location.href = "cart.html";
}

async function checkout() {
    cart = JSON.parse(localStorage.getItem("shopCart")) || [];

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const customerName = prompt("Enter your full name:");
    if (!customerName) return;

    const phone = prompt("Enter your phone number:");
    if (!phone) return;

    const address = prompt("Enter your delivery address:");
    if (!address) return;

    const total = cart.reduce((sum, item) => {
        return sum + Number(item.price) * Number(item.quantity || 1);
    }, 0);

    try {
const response = await fetch("https://shopnepal1.onrender.com/api/orders", {
            method: "POST",
            headers: {        
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                customerName,
                phone,
                address,
                items: cart,
                total
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Order failed");
        }

        alert("Order placed successfully!");

        localStorage.removeItem("shopCart");

        window.location.reload();

    } catch (error) {
        console.error("Order Error:", error);
        alert("Order could not be sent. Please check the server.");
    }
}

if (document.getElementById("product-list")) {
    displayProducts(products);
}

if (document.getElementById("cart-items")) {
    displayCart();
}

function displayCart() {
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    if (!cartItems) return;

    cart = JSON.parse(localStorage.getItem("shopCart")) || [];

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(item => {
        const quantity = Number(item.quantity || 1);
        const subtotal = Number(item.price) * quantity;

        total += subtotal;

        cartItems.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}" width="80">
                <h3>${item.name}</h3>
                <p>Price: Rs. ${item.price}</p>

                <button onclick="changeQuantity(${item.id}, -1)">−</button>

                <span>${quantity}</span>

                <button onclick="changeQuantity(${item.id}, 1)">+</button>

                <p>Subtotal: Rs. ${subtotal}</p>

                <button onclick="removeFromCart(${item.id})">
                    Remove
                </button>
            </div>
        `;
    });

    if (cartTotal) {
        cartTotal.innerText = "Total: Rs. " + total;
    }
}

function changeQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);

    if (!item) return;

    item.quantity = Number(item.quantity || 1) + change;

    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== productId);
    }

    localStorage.setItem("shopCart", JSON.stringify(cart));

    displayCart();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);

    localStorage.setItem("shopCart", JSON.stringify(cart));

    displayCart();
}
