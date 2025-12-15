let order = JSON.parse(localStorage.getItem("order")) || [];

const menu = [
  // Coffee & Drinks
  { name: "Latte", price: 12, category: "Coffee & Drinks", desc: "Creamy milk coffee" },
  { name: "Cappuccino", price: 14, category: "Coffee & Drinks", desc: "Rich & foamy" },
  { name: "Americano", price: 10, category: "Coffee & Drinks", desc: "Classic black coffee" },
  { name: "Iced Coffee", price: 7, category: "Coffee & Drinks", desc: "Chilled & refreshing" },
  { name: "Mocha", price: 15, category: "Coffee & Drinks", desc: "Chocolate flavored coffee" },

  // Sandwiches & Burgers
  { name: "Burger", price: 12, category: "Sandwiches & Burgers", desc: "Beef patty with cheese" },
  { name: "Cheese Sandwich", price: 9, category: "Sandwiches & Burgers", desc: "Grilled with cheddar" },
  { name: "Veggie Wrap", price: 11, category: "Sandwiches & Burgers", desc: "Fresh vegetables & hummus" },
  { name: "Pizza Slice", price: 18, category: "Sandwiches & Burgers", desc: "Margherita classic" },

  // Desserts & Cakes
  { name: "Chocolate Cake", price: 18, category: "Desserts & Cakes", desc: "Soft & moist" },
  { name: "Cheesecake", price: 16, category: "Desserts & Cakes", desc: "Rich creamy delight" },
  { name: "Brownie", price: 12, category: "Desserts & Cakes", desc: "Fudgy chocolate treat" },
  { name: "Cupcake", price: 8, category: "Desserts & Cakes", desc: "Sweet bite-size cake" },

  // Extras / Sides
  { name: "Fries", price: 6, category: "Extras / Sides", desc: "Crispy golden fries" },
  { name: "Onion Rings", price: 7, category: "Extras / Sides", desc: "Crunchy onion rings" },
  { name: "Cola", price: 4, category: "Extras / Sides", desc: "Chilled beverage" },
  { name: "Orange Juice", price: 5, category: "Extras / Sides", desc: "Freshly squeezed" },
  { name: "Water Bottle", price: 2, category: "Extras / Sides", desc: "Pure drinking water" }
];

function displayMenu() {
  const container = document.getElementById("menuContainer");
  if (!container) return;

  let currentCategory = "";
  menu.forEach(item => {
    if (item.category !== currentCategory) {
      currentCategory = item.category;
      const catHeader = document.createElement("h3");
      catHeader.textContent = "🍴 " + currentCategory;
      catHeader.style.color = "#5b3a29";
      container.appendChild(catHeader);
    }

    const div = document.createElement("div");
    div.className = "card menu-item";
    div.innerHTML = `
      <div>
        <strong>${item.name}</strong><br>
        <small>${item.desc}</small><br>
        <span class="price">RM ${item.price}</span>
      </div>
      <div style="display:flex; gap:8px; align-items:center;">
        <input type="number" min="1" value="1" class="quantity">
        <button class="primary">Add</button>
      </div>
    `;

    const button = div.querySelector("button");
    const qtyInput = div.querySelector(".quantity");
    button.addEventListener("click", () => {
      const qty = parseInt(qtyInput.value) || 1;
      for (let i = 0; i < qty; i++) {
        addItem(item.name, item.price);
      }
      alert(`${item.name} x${qty} added!`);
    });

    container.appendChild(div);
  });
}

function selectType(type) {
  localStorage.setItem("orderType", type);
  window.location.href = "menu.html";
}

function addItem(name, price) {
  order.push({ name, price });
  localStorage.setItem("order", JSON.stringify(order));
}

function goCheckout() {
  window.location.href = "checkout.html";
}

function placeOrder() {
  const contact = document.getElementById("contact").value;
  if (!contact) {
    alert("Please enter phone or email");
    return;
  }
  localStorage.setItem("contact", contact);
  window.location.href = "receipt.html";
}

function clearOrder() {
  localStorage.clear();
  window.location.href = "index.html";
}

// Load order summary
if (document.getElementById("orderSummary")) {
  const summary = document.getElementById("orderSummary");
  const counts = {};
  order.forEach(item => {
    counts[item.name] = counts[item.name] ? counts[item.name] + 1 : 1;
  });
  let total = 0;
  for (let name in counts) {
    const itemPrice = order.find(o => o.name === name).price;
    const subtotal = itemPrice * counts[name];
    total += subtotal;
    summary.innerHTML += `<p>${name} x${counts[name]} - RM ${subtotal}</p>`;
  }
  summary.innerHTML += `<hr><strong>Total: RM ${total}</strong>`;
}

// Load receipt
if (document.getElementById("receipt")) {
  const r = document.getElementById("receipt");
  const counts = {};
  order.forEach(item => {
    counts[item.name] = counts[item.name] ? counts[item.name] + 1 : 1;
  });
  let total = 0;
  let html = "";
  for (let name in counts) {
    const itemPrice = order.find(o => o.name === name).price;
    const subtotal = itemPrice * counts[name];
    total += subtotal;
    html += `<p>${name} x${counts[name]} - RM ${subtotal}</p>`;
  }
  html += `<hr><h3>Total: RM ${total}</h3>`;
  html += `<p>Order Type: ${localStorage.getItem("orderType")}</p>`;
  html += `<p>Contact: ${localStorage.getItem("contact")}</p>`;
  html += `<p>Thank you! ❤️ Enjoy your meal!</p>`;
  r.innerHTML = html;
}

// Call menu display
displayMenu();
