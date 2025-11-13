// ====== Navigation ======
function showPage(pageId) {
  const pages = document.querySelectorAll(".page");
  pages.forEach((p) => (p.style.display = "none"));
  document.getElementById(pageId).style.display = "block";
}

window.onload = function () {
  showPage("home");
  displayProducts();
};

// ====== Product List with Correct Images ======
const products = [
  {
    name: "Smartphone X",
    price: 19999,
    image: "https://m.media-amazon.com/images/I/71hIfcIPyxS._SL1500_.jpg",
  },
  {
    name: "Wireless Headphones",
    price: 2999,
    image: "https://m.media-amazon.com/images/I/61CGHv6kmWL._SL1500_.jpg",
  },
  {
    name: "Smartwatch Pro",
    price: 4999,
    image: "https://m.media-amazon.com/images/I/61ZjlBOp+rL._SL1500_.jpg",
  },
  {
    name: "Gaming Laptop",
    price: 69999,
    image: "https://m.media-amazon.com/images/I/61q6x-ll5FL._SL1500_.jpg",
  },
  {
    name: "DSLR Camera",
    price: 39999,
    image: "https://m.media-amazon.com/images/I/81QpkIctqPL._SL1500_.jpg",
  },
];

// ====== Display Products ======
function displayProducts() {
  const container = document.getElementById("productGrid");
  container.innerHTML = "";
  products.forEach((p) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}" style="width:100%; height:150px; border-radius:8px;">
      <h4>${p.name}</h4>
      <p>High-quality and trending product.</p>
      <strong>₹${p.price}</strong>
      <button onclick="addToWishlist('${p.name}')">Add to Wishlist</button>
      <button onclick="addToOrder('${p.name}')">Order Now</button>
    `;
    container.appendChild(card);
  });
}

// ====== Wishlist and Orders ======
const wishlist = [];
const orders = [];

function addToWishlist(name) {
  wishlist.push(name);
  alert(`${name} added to Wishlist!`);
  displayWishlist();
}

function addToOrder(name) {
  orders.push(name);
  alert(`${name} added to Orders!`);
  displayOrders();
}

function displayWishlist() {
  const w = document.getElementById("wishlistList");
  w.innerHTML = "";
  wishlist.forEach((item) => {
    const div = document.createElement("div");
    div.textContent = item;
    w.appendChild(div);
  });
}

function displayOrders() {
  const o = document.getElementById("orderList");
  o.innerHTML = "";
  orders.forEach((item) => {
    const div = document.createElement("div");
    div.textContent = item;
    o.appendChild(div);
  });
}

// ====== Form Validation ======
function validateForm(formType) {
  let errors = [];
  if (formType === "register") {
    const username = document.getElementById("regUser").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPass").value.trim();

    if (username === "" || email === "" || password === "") {
      errors.push("All fields are required for registration!");
    } else if (!email.includes("@")) {
      errors.push("Enter a valid email address!");
    } else if (password.length < 6) {
      errors.push("Password must be at least 6 characters!");
    } else {
      alert("Registration Successful!");
      document.getElementById("registerForm").reset();
    }
  }

  if (formType === "login") {
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPass").value.trim();

    if (email === "" || password === "") {
      errors.push("Please enter both email and password!");
    } else {
      alert("Login Successful!");
      document.getElementById("loginForm").reset();
    }
  }

  document.getElementById("errors").innerText = errors.join("\n");
}
