


/* =====================
   PRODUCT DATA
===================== */
const products = [
  {
    id: 1,
    name: "Running Shoes",
    price: 59,
    category: "Footwear",
    description: "Comfortable lightweight running shoes.",
    image: "images/shoes.jpg",
    manufacturingDate: "2024-05-01",
    material: "Breathable mesh upper, rubber sole",
    color: "Black/Blue",
    model: "RS-100"
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 129,
    category: "Electronics",
    description: "Water-resistant smart watch with fitness tracking.",
    image: "images/watch.jpg",
    manufacturingDate: "2023-11-15",
    material: "Aluminum case, silicone strap",
    color: "Silver/Black",
    model: "SW-Active"
  },
  {
    id: 3,
    name: "Leather Backpack",
    price: 89,
    category: "Bags",
    description: "Stylish leather backpack.",
    image: "images/backpack.jpg",
    manufacturingDate: "2024-01-20",
    material: "Genuine leather, polyester lining",
    color: "Brown",
    model: "LB-Classic"
  },
  {
    id: 4,
    name: "Wireless Headphones",
    price: 99,
    category: "Electronics",
    description: "Noise-cancelling headphones.",
    image: "images/headphones.jpg",
    manufacturingDate: "2024-03-05",
    material: "Plastic housing, memory-foam earcups",
    color: "Matte Black",
    model: "WH-NoiseX"
  },
  {
    id: 5,
    name: "Laptop Bag",
    price: 75,
    category: "Bags",
    description: "Durable laptop bag.",
    image: "images/laptopbag.jpg",
    manufacturingDate: "2023-09-10",
    material: "Nylon exterior, padded laptop compartment",
    color: "Dark Grey",
    model: "LB-Guard"
  },
  {
    id: 6,
    name: "Casual Sneakers",
    price: 65,
    category: "Footwear",
    description: "Everyday casual sneakers with cushioned sole.",
    image: "images/sneakers.jpg",
    manufacturingDate: "2024-02-18",
    material: "Canvas upper, rubber sole",
    color: "White/Grey",
    model: "CS-Comfort"
  },
  {
    id: 7,
    name: "Bluetooth Speaker",
    price: 79,
    category: "Electronics",
    description: "Portable Bluetooth speaker with deep bass.",
    image: "images/speaker.jpg",
    manufacturingDate: "2024-01-08",
    material: "ABS plastic, metal grille",
    color: "Black/Red",
    model: "BS-SoundPro"
  },
  {
    id: 8,
    name: "Travel Duffel Bag",
    price: 95,
    category: "Bags",
    description: "Spacious travel duffel bag with reinforced handles.",
    image: "images/duffelbag.jpg",
    manufacturingDate: "2023-12-12",
    material: "Water-resistant polyester",
    color: "Olive Green",
    model: "TD-Explorer"
  },
  {
    id: 9,
    name: "Fitness Tracker Band",
    price: 49,
    category: "Electronics",
    description: "Slim fitness tracker with heart rate monitoring.",
    image: "images/fitnesstracker.jpg",
    manufacturingDate: "2024-04-02",
    material: "Silicone strap, polymer body",
    color: "Black",
    model: "FT-Core"
  },
  {
    id: 10,
    name: "Office Messenger Bag",
    price: 85,
    category: "Bags",
    description: "Professional messenger bag for office use.",
    image: "images/messengerbag.jpg",
    manufacturingDate: "2023-10-22",
    material: "Faux leather, fabric lining",
    color: "Tan Brown",
    model: "MB-OfficePro"
  },
  {
    id: 11,
    name: "Trail Running Shoes",
    price: 110,
    category: "Footwear",
    description: "Rugged trail running shoes with superior grip.",
    image: "images/trailshoes.jpg",
    manufacturingDate: "2024-03-14",
    material: "Synthetic mesh, reinforced rubber sole",
    color: "Grey/Orange",
    model: "TR-GripX"
  },
  {
    id: 12,
    name: "Digital Camera",
    price: 299,
    category: "Electronics",
    description: "High-resolution digital camera for photography and video recording.",
    image: "images/camera.jpg",
    manufacturingDate: "2024-01-25",
    material: "Polycarbonate body, glass lens",
    color: "Black",
    model: "DC-ProShot"
  },
  {
    id: 13,
    name: "Formal Leather Shoes",
    price: 120,
    category: "Footwear",
    description: "Elegant formal leather shoes suitable for office and events.",
    image: "images/formalshoes.jpg",
    manufacturingDate: "2023-11-30",
    material: "Genuine leather upper, rubber sole",
    color: "Dark Brown",
    model: "FL-Executive"
  },
  {
    id: 14,
    name: "Noise Cancelling Earbuds",
    price: 89,
    category: "Electronics",
    description: "Compact wireless earbuds with active noise cancellation.",
    image: "images/earbuds.jpg",
    manufacturingDate: "2024-03-20",
    material: "Plastic body, silicone ear tips",
    color: "White",
    model: "NC-EarMini"
  },
  {
    id: 15,
    name: "Gym Sports Bag",
    price: 60,
    category: "Bags",
    description: "Lightweight gym bag with ventilated shoe compartment.",
    image: "images/gymsportsbag.jpg",
    manufacturingDate: "2024-02-05",
    material: "Polyester fabric, mesh panels",
    color: "Black/Green",
    model: "GS-Flex"
  }
];

/* =====================
   CART STORAGE
===================== */
let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* =====================
   RENDER PRODUCTS
===================== */
function renderProducts(list) {
  const productList = document.getElementById("product-list");
  if (!productList) return;

  productList.innerHTML = "";

  if (!list || list.length === 0) {
    productList.innerHTML = `<p class="no-results">No products found.</p>`;
    return;
  }

  list.forEach(product => {
    productList.innerHTML += `
      <div class="product" data-id="${product.id}">
        <img src="${product.image}">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <p class="price">$${product.price}</p>
        <button class="add-btn" data-id="${product.id}">Add to Cart</button>
      </div>
    `;
  });

  document.querySelectorAll(".product").forEach(card => {
    const id = parseInt(card.dataset.id);
    card.addEventListener("click", () => viewProduct(id));

    card.querySelector(".add-btn").addEventListener("click", e => {
      e.stopPropagation();
      addToCart(id, 1);
    });
  });
}

renderProducts(products);

/* =====================
   VIEW PRODUCT
===================== */
function viewProduct(id) {
  localStorage.setItem("selectedProduct", id);
  window.location.href = "product.html";
}

/* =====================
   ADD TO CART
===================== */
function addToCart(id, qty) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ ...product, qty });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart");
}
function updateQty(index, change) {
  cart[index].qty += change;

  if (cart[index].qty < 1) {
    cart.splice(index, 1);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  location.reload();
}


/* =====================
   CART PAGE (FIXED)
===================== */
const cartItems = document.getElementById("cart-items");
const totalEl = document.getElementById("total");

if (cartItems && totalEl) {
  let total = 0;
  cartItems.innerHTML = "";

  cart.forEach((item, index) => {
    const subtotal = item.price * item.qty;
    total += subtotal;

    cartItems.innerHTML += `
      <div class="cart-item cart-layout">
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-info">
          <h3>${item.name}</h3>
          <p>Price: $${item.price}</p>
          <p>Quantity: ${item.qty}</p>
          <p><strong>Subtotal:</strong> $${subtotal}</p>
        </div>
        <button class="remove" onclick="removeItem(${index})">Remove</button>
      </div>
    `;
  });

  totalEl.innerText = total;
}

/* =====================
   REMOVE ITEM
===================== */
function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  location.reload();
}

/* =====================
   PRODUCT DETAILS PAGE
===================== */
const productDetails = document.getElementById("product-details");

if (productDetails) {
  const productId = parseInt(localStorage.getItem("selectedProduct"), 10);
  const product = products.find(p => p.id === productId);

  if (product) {
    productDetails.innerHTML = `
      <div class="product-detail">
        <img src="${product.image}" alt="${product.name}">
        <div class="detail-info">
          <h2>${product.name}</h2>
          <p class="price">$${product.price}</p>

          <p><strong>Category:</strong> ${product.category}</p>
          <p><strong>Model:</strong> ${product.model}</p>
          <p><strong>Manufactured:</strong> ${product.manufacturingDate}</p>
          <p><strong>Material:</strong> ${product.material}</p>
          <p><strong>Color:</strong> ${product.color}</p>

          <h3>Description</h3>
          <p>${product.description}</p>

          <div style="margin-top:12px;">
            <label>Quantity:</label>
            <input type="number" id="qty" value="1" min="1" style="width:60px;">
          </div>

          <button style="margin-top:12px;"
            onclick="addToCart(${product.id}, getQty())">
            Add to Cart
          </button>
        </div>
      </div>
    `;
  } else {
    productDetails.innerHTML = `<p class="no-results">Product not found.</p>`;
  }
}

/* Quantity helper */
function getQty() {
  return parseInt(document.getElementById("qty").value);
}
/* =====================
   SEARCH + CATEGORY FILTER (FIXED)
===================== */
function filterProducts() {
  const searchInput = document.getElementById("searchInput");
  const categorySelect = document.getElementById("categoryFilter");

  const searchText = searchInput ? searchInput.value.toLowerCase() : "";
  const selectedCategory = categorySelect ? categorySelect.value : "all";

  const filteredProducts = products.filter(product => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchText) ||
      product.description.toLowerCase().includes(searchText);

    const matchesCategory =
      selectedCategory === "all" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  renderProducts(filteredProducts);
}
/* =====================
   FILTER EVENT LISTENERS
===================== */
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

if (searchInput) {
  searchInput.addEventListener("keyup", filterProducts);
}

if (categoryFilter) {
  categoryFilter.addEventListener("change", filterProducts);
}
/* =====================
   SPRINKLE BACKGROUND EFFECT
===================== */
(function createSprinkles() {
  const container = document.getElementById("sprinkles");
  if (!container) return;

  const colors = [
    "rgba(255,255,255,0.8)",
    "rgba(255,213,79,0.9)",
    "rgba(155,89,182,0.8)",
    "rgba(126,214,223,0.8)"
  ];

  const COUNT = 40;

  for (let i = 0; i < COUNT; i++) {
    const s = document.createElement("span");

    const size = Math.random() * 6 + 4; // 4px – 10px
    s.style.width = size + "px";
    s.style.height = size + "px";

    s.style.left = Math.random() * 100 + "%";
    s.style.top = Math.random() * -100 + "vh";

    s.style.background =
      colors[Math.floor(Math.random() * colors.length)];

    s.style.animationDuration = 6 + Math.random() * 8 + "s";
    s.style.animationDelay = -Math.random() * 10 + "s";

    container.appendChild(s);
  }
})();


function placeOrder(e) {
  e.preventDefault();

  const name = document.getElementById("custName").value.trim();
  const email = document.getElementById("custEmail").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const address = document.getElementById("custAddress").value.trim();

  if (!name || !email || !phone || !address) {
    alert("Please fill all fields");
    return;
  }

  if (!email.includes("@")) {
    alert("Enter a valid email");
    return;
  }

  if (phone.length !== 10 || isNaN(phone)) {
    alert("Enter a valid 10-digit phone number");
    return;
  }

  // ✅ GET LOGGED USER
  const loggedUser = localStorage.getItem("loggedInUser");
  if (!loggedUser) {
    alert("Please login again");
    window.location.href = "login.html";
    return;
  }

  // ✅ LOAD USERS
  let users = JSON.parse(localStorage.getItem("users")) || [];

  const userIndex = users.findIndex(u => u.email === loggedUser);

  if (userIndex === -1) {
    alert("User not found");
    return;
  }

  // ✅ SAVE ORDER
  users[userIndex].orders.push({
    items: cart,
    total: cart.reduce((sum, i) => sum + i.price * i.qty, 0),
    date: new Date().toLocaleString()
  });

  localStorage.setItem("users", JSON.stringify(users));
  localStorage.removeItem("cart");

  alert("Order placed successfully!");
  window.location.href = "thankyou.html";
}

/* =====================
   LOGIN USER
===================== */
function loginUser(e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  let users = JSON.parse(localStorage.getItem("users"));

  // Create default users if not exists
  if (!users) {
    users = [
      { email: "user@test.com", password: "123456", orders: [] },
      { email: "admin@test.com", password: "admin123", orders: [] }
    ];
    localStorage.setItem("users", JSON.stringify(users));
  }

  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (!user) {
    alert("Invalid email or password");
    return;
  }

  localStorage.setItem("loggedInUser", email);
  alert("Login successful!");
  window.location.href = "index.html";
}
/* =====================
   DISPLAY ORDER HISTORY
===================== */
const ordersDiv = document.getElementById("orders");

if (ordersDiv) {
  const loggedUser = localStorage.getItem("loggedInUser");
  let users = JSON.parse(localStorage.getItem("users")) || [];

  const user = users.find(u => u.email === loggedUser);

  if (!user || user.orders.length === 0) {
    ordersDiv.innerHTML = "<p style='text-align:center;'>No orders found.</p>";
  } else {
    user.orders.forEach((order, index) => {
      ordersDiv.innerHTML += `
        <div class="cart-item">
          <h3>Order #${index + 1}</h3>
          <p><strong>Date:</strong> ${order.date}</p>
          <p><strong>Total:</strong> $${order.total}</p>
        </div>
      `;
    });
  }
}
/* =====================
   PAGE FADE OUT ON NAV
===================== */

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("a").forEach(link => {
    const href = link.getAttribute("href");

    if (!href || href.startsWith("#")) return;

    link.addEventListener("click", e => {
      e.preventDefault();
      document.body.classList.add("fade-out");

      setTimeout(() => {
        window.location.href = href;
      }, 300);
    });
  });
});
