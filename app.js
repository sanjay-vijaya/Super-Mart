const categoryMap = [
  { id: "all", label: "All Sections" },
  { id: "vegetables", label: "Vegetable Section" },
  { id: "fruits", label: "Fruits Section" },
  { id: "chocolates", label: "Chocolate Section" },
  { id: "foods", label: "Food Section" },
];

const defaultMenu = [
  {
    id: "veg-1",
    name: "Tomato",
    category: "vegetables",
    price: 30,
    image:
      "https://images.unsplash.com/photo-1461009209120-1037f55be9d5?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: "veg-2",
    name: "Potata",
    category: "vegetables",
    price: 40,
    image:
      "https://images.unsplash.com/photo-1484659619207-9165d119dafe?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: "veg-3",
    name: "Carrat",
    category: "vegetables",
    price: 35,
    image:
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: "veg-4",
    name: "Posiniga",
    category: "vegetables",
    price: 28,
    image:
      "https://images.unsplash.com/photo-1506806732259-39c2d0268443?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: "veg-5",
    name: "Thegga",
    category: "vegetables",
    price: 32,
    image:
      "https://images.unsplash.com/photo-1506806732259-39c2d0268443?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: "veg-6",
    name: "Biecnns",
    category: "vegetables",
    price: 38,
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: "veg-7",
    name: "Soraga",
    category: "vegetables",
    price: 45,
    image:
      "https://images.unsplash.com/photo-1502740479091-635887520276?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: "veg-8",
    name: "Drumptrick",
    category: "vegetables",
    price: 55,
    image:
      "https://images.unsplash.com/photo-1502740479091-635887520276?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: "fruit-1",
    name: "Apple",
    category: "fruits",
    price: 90,
    image:
      "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: "fruit-2",
    name: "Orange",
    category: "fruits",
    price: 80,
    image:
      "https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: "fruit-3",
    name: "Dragonfruit",
    category: "fruits",
    price: 160,
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: "fruit-4",
    name: "Banana",
    category: "fruits",
    price: 50,
    image:
      "https://images.unsplash.com/photo-1574226516831-e1dff420e43e?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: "fruit-5",
    name: "Mixed Nuts",
    category: "fruits",
    price: 240,
    image:
      "https://images.unsplash.com/photo-1517495306984-c1e4e19d57c7?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: "fruit-6",
    name: "Mango",
    category: "fruits",
    price: 120,
    image:
      "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: "fruit-7",
    name: "Gauva",
    category: "fruits",
    price: 95,
    image:
      "https://images.unsplash.com/photo-1502740479091-635887520276?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: "fruit-8",
    name: "Red Banana",
    category: "fruits",
    price: 110,
    image:
      "https://images.unsplash.com/photo-1574226516831-e1dff420e43e?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: "choco-1",
    name: "Cadbury Dairy Milk",
    category: "chocolates",
    price: 120,
    image:
      "https://images.unsplash.com/photo-1481391032119-d89fee407e44?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: "choco-2",
    name: "Mars Bar",
    category: "chocolates",
    price: 140,
    image:
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: "choco-3",
    name: "Tony's Chocolonely",
    category: "chocolates",
    price: 210,
    image:
      "https://images.unsplash.com/photo-1481391032119-d89fee407e44?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: "choco-4",
    name: "Milk Chocolate",
    category: "chocolates",
    price: 90,
    image:
      "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: "choco-5",
    name: "Caramilk",
    category: "chocolates",
    price: 160,
    image:
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: "choco-6",
    name: "Lindt Excellence",
    category: "chocolates",
    price: 240,
    image:
      "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: "choco-7",
    name: "Cadbury Bournville",
    category: "chocolates",
    price: 180,
    image:
      "https://images.unsplash.com/photo-1481391032119-d89fee407e44?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: "choco-8",
    name: "Cadbury Crunchie",
    category: "chocolates",
    price: 150,
    image:
      "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: "choco-9",
    name: "Cadbury 5 Star",
    category: "chocolates",
    price: 35,
    image:
      "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: "food-1",
    name: "Biryani",
    category: "foods",
    price: 220,
    image:
      "https://images.unsplash.com/photo-1608039829574-707c7020cf9b?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: "food-2",
    name: "White Rice",
    category: "foods",
    price: 80,
    image:
      "https://images.unsplash.com/photo-1433622070098-754fdf81c929?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: "food-3",
    name: "Coffee",
    category: "foods",
    price: 60,
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: "food-4",
    name: "Tea",
    category: "foods",
    price: 45,
    image:
      "https://images.unsplash.com/photo-1504983169391-4b96bb038650?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: "food-5",
    name: "Dosa",
    category: "foods",
    price: 90,
    image:
      "https://images.unsplash.com/photo-1668236543096-0bc7c24bf1c4?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: "food-6",
    name: "Idli",
    category: "foods",
    price: 70,
    image:
      "https://images.unsplash.com/photo-1505253758473-96b7015fcd40?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: "food-7",
    name: "Poori",
    category: "foods",
    price: 85,
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=500&q=60",
  },
];

const storageKeys = {
  menu: "freshpoint_menu_items",
  sales: "freshpoint_monthly_sales",
};

const state = {
  items: [],
  cart: [],
  editingId: null,
  monthlySales: new Array(12).fill(0),
  chart: null,
};

const dom = {};

document.addEventListener("DOMContentLoaded", () => {
  cacheDom();
  hydrateState();
  bindEvents();
  renderAll();
});

function cacheDom() {
  dom.menuGrid = document.getElementById("menuGrid");
  dom.categoryFilter = document.getElementById("categoryFilter");
  dom.statOrders = document.getElementById("statOrders");
  dom.statSales = document.getElementById("statSales");
  dom.statItems = document.getElementById("statItems");
  dom.cartList = document.getElementById("cartList");
  dom.cartEmpty = document.getElementById("cartEmpty");
  dom.subtotal = document.getElementById("subtotal");
  dom.tax = document.getElementById("tax");
  dom.grandTotal = document.getElementById("grandTotal");
  dom.itemForm = document.getElementById("itemForm");
  dom.itemId = document.getElementById("itemId");
  dom.itemName = document.getElementById("itemName");
  dom.itemCategory = document.getElementById("itemCategory");
  dom.itemPrice = document.getElementById("itemPrice");
  dom.itemImage = document.getElementById("itemImage");
  dom.manageTable = document.getElementById("manageTable");
  dom.menuSearch = document.getElementById("menuSearch");
  dom.salesTable = document.getElementById("salesTable");
  dom.salesChart = document.getElementById("salesChart");
  dom.confirmDelete = document.getElementById("confirmDelete");
  dom.deleteText = document.getElementById("deleteText");
  dom.toast = document.getElementById("toast");
}

function hydrateState() {
  const storedMenu = localStorage.getItem(storageKeys.menu);
  state.items = storedMenu ? JSON.parse(storedMenu) : defaultMenu;
  const storedSales = localStorage.getItem(storageKeys.sales);
  state.monthlySales = storedSales
    ? JSON.parse(storedSales)
    : new Array(12).fill(0);
}

function bindEvents() {
  document
    .getElementById("scrollMenu")
    .addEventListener("click", () =>
      document.getElementById("menuSection").scrollIntoView({ behavior: "smooth" })
    );
  document
    .getElementById("scrollReports")
    .addEventListener("click", () =>
      document.getElementById("reportsSection").scrollIntoView({ behavior: "smooth" })
    );
  document
    .getElementById("clearCart")
    .addEventListener("click", () => clearCart(true));
  document
    .getElementById("printBill")
    .addEventListener("click", () => window.print());
  document
    .getElementById("completeSale")
    .addEventListener("click", completeSale);
  document
    .getElementById("seedReport")
    .addEventListener("click", seedReport);
  dom.categoryFilter.addEventListener("change", renderMenu);
  dom.menuSearch.addEventListener("input", renderManageTable);
  dom.itemForm.addEventListener("submit", handleSaveItem);
  document.getElementById("resetForm").addEventListener("click", resetForm);
}

function renderAll() {
  renderFilters();
  renderMenu();
  renderCart();
  renderManageTable();
  renderSales();
  populateCategorySelect();
  updateStats();
}

function renderFilters() {
  dom.categoryFilter.innerHTML = categoryMap
    .map((c) => `<option value="${c.id}">${c.label}</option>`)
    .join("");
}

function populateCategorySelect() {
  dom.itemCategory.innerHTML = categoryMap
    .filter((c) => c.id !== "all")
    .map((c) => `<option value="${c.id}">${c.label}</option>`)
    .join("");
}

function renderMenu() {
  const selected = dom.categoryFilter.value || "all";
  const filtered =
    selected === "all"
      ? state.items
      : state.items.filter((item) => item.category === selected);
  if (!filtered.length) {
    dom.menuGrid.innerHTML = `<p>No items in this category yet.</p>`;
    return;
  }
  dom.menuGrid.innerHTML = filtered
    .map(
      (item) => `<article class="menu-card">
        <div class="menu-card__image">
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
        </div>
        <div>
          <strong>${item.name}</strong>
          <p class="eyebrow">${getCategoryLabel(item.category)}</p>
        </div>
        <span class="menu-card__price">₹${item.price}</span>
        <button class="btn secondary" data-add="${item.id}">
          Add to cart
        </button>
      </article>`
    )
    .join("");
  dom.menuGrid.querySelectorAll("[data-add]").forEach((btn) =>
    btn.addEventListener("click", () => addToCart(btn.dataset.add))
  );
}

function getCategoryLabel(id) {
  return categoryMap.find((c) => c.id === id)?.label ?? id;
}

function addToCart(id) {
  const item = state.items.find((i) => i.id === id);
  if (!item) return;
  const existing = state.cart.find((c) => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ ...item, qty: 1 });
  }
  renderCart();
  updateStats();
  showToast(`${item.name} added to cart`, "success");
}

function renderCart() {
  if (!state.cart.length) {
    dom.cartList.innerHTML = "";
    dom.cartEmpty.hidden = false;
    updateBillSummary();
    return;
  }
  dom.cartEmpty.hidden = true;
  dom.cartList.innerHTML = state.cart
    .map(
      (item) => `<li class="cart-item">
        <div class="cart-item__top">
          <strong>${item.name}</strong>
          <span>₹${item.price}</span>
        </div>
        <div class="cart-item__actions">
          <button data-dec="${item.id}">-</button>
          <span>${item.qty}</span>
          <button data-inc="${item.id}">+</button>
          <button data-remove="${item.id}" title="Remove item">×</button>
          <span>₹${item.price * item.qty}</span>
        </div>
      </li>`
    )
    .join("");
  dom.cartList.querySelectorAll("[data-inc]").forEach((btn) =>
    btn.addEventListener("click", () => updateCartQty(btn.dataset.inc, 1))
  );
  dom.cartList.querySelectorAll("[data-dec]").forEach((btn) =>
    btn.addEventListener("click", () => updateCartQty(btn.dataset.dec, -1))
  );
  dom.cartList.querySelectorAll("[data-remove]").forEach((btn) =>
    btn.addEventListener("click", () => removeFromCart(btn.dataset.remove))
  );
  updateBillSummary();
}

function updateCartQty(id, delta) {
  const item = state.cart.find((c) => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((c) => c.id !== id);
  }
  renderCart();
  updateStats();
}

function removeFromCart(id) {
  state.cart = state.cart.filter((item) => item.id !== id);
  renderCart();
  updateStats();
}

function clearCart(notify = false) {
  state.cart = [];
  renderCart();
  updateStats();
  if (notify) showToast("Cart cleared", "success");
}

function updateBillSummary() {
  const subtotalValue = state.cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );
  const taxValue = Math.round(subtotalValue * 0.05);
  const grand = subtotalValue + taxValue;
  dom.subtotal.textContent = formatCurrency(subtotalValue);
  dom.tax.textContent = formatCurrency(taxValue);
  dom.grandTotal.textContent = formatCurrency(grand);
}

function formatCurrency(num) {
  return `₹${num.toLocaleString("en-IN")}`;
}

function handleSaveItem(event) {
  event.preventDefault();
  const name = dom.itemName.value.trim();
  const category = dom.itemCategory.value;
  const price = Number(dom.itemPrice.value);
  const image =
    dom.itemImage.value.trim() ||
    "https://images.unsplash.com/photo-1502740479091-635887520276?auto=format&fit=crop&w=500&q=60";
  if (!name || !category || !price) {
    showToast("Please complete the form", "error");
    return;
  }

  if (state.editingId) {
    const index = state.items.findIndex((i) => i.id === state.editingId);
    if (index > -1) {
      state.items[index] = {
        ...state.items[index],
        name,
        category,
        price,
        image,
      };
      showToast("Item updated", "success");
    }
  } else {
    const id = `${category}-${Date.now()}`;
    state.items.push({ id, name, category, price, image });
    showToast("Item created", "success");
  }
  persistMenu();
  resetForm();
  renderMenu();
  renderManageTable();
  updateStats();
}

function resetForm() {
  dom.itemForm.reset();
  dom.itemId.value = "";
  state.editingId = null;
}

function renderManageTable() {
  const search = dom.menuSearch.value?.toLowerCase() ?? "";
  const filtered = state.items.filter(
    (item) =>
      item.name.toLowerCase().includes(search) ||
      getCategoryLabel(item.category).toLowerCase().includes(search)
  );
  dom.manageTable.innerHTML = filtered
    .map(
      (item) => `<tr>
        <td>${item.name}</td>
        <td>${getCategoryLabel(item.category)}</td>
        <td>${formatCurrency(item.price)}</td>
        <td>
          <div class="manage-actions">
            <button class="btn ghost" data-edit="${item.id}">Edit</button>
            <button class="btn danger" data-delete="${item.id}">Delete</button>
          </div>
        </td>
      </tr>`
    )
    .join("");
  dom.manageTable.querySelectorAll("[data-edit]").forEach((btn) =>
    btn.addEventListener("click", () => loadItemForEdit(btn.dataset.edit))
  );
  dom.manageTable.querySelectorAll("[data-delete]").forEach((btn) =>
    btn.addEventListener("click", () => confirmDelete(btn.dataset.delete))
  );
}

function loadItemForEdit(id) {
  const item = state.items.find((i) => i.id === id);
  if (!item) return;
  dom.itemId.value = item.id;
  dom.itemName.value = item.name;
  dom.itemCategory.value = item.category;
  dom.itemPrice.value = item.price;
  dom.itemImage.value = item.image;
  state.editingId = id;
  dom.itemName.focus();
}

function confirmDelete(id) {
  const item = state.items.find((i) => i.id === id);
  if (!item) return;
  dom.deleteText.textContent = `Remove ${item.name} from the menu?`;
  dom.confirmDelete.showModal();
  dom.confirmDelete.onclose = () => {
    if (dom.confirmDelete.returnValue === "confirm") {
      deleteItem(id);
    }
  };
}

function deleteItem(id) {
  state.items = state.items.filter((item) => item.id !== id);
  state.cart = state.cart.filter((item) => item.id !== id);
  persistMenu();
  renderMenu();
  renderManageTable();
  renderCart();
  updateStats();
  showToast("Item deleted", "success");
}

function persistMenu() {
  localStorage.setItem(storageKeys.menu, JSON.stringify(state.items));
}

function renderSales() {
  const rows = state.monthlySales
    .map(
      (value, index) => `<tr>
        <td>${monthName(index)}</td>
        <td>${formatCurrency(value)}</td>
      </tr>`
    )
    .join("");
  dom.salesTable.innerHTML = rows;
  renderChart();
  updateStats();
}

function renderChart() {
  if (state.chart) {
    state.chart.data.datasets[0].data = state.monthlySales;
    state.chart.update();
    return;
  }
  state.chart = new Chart(dom.salesChart, {
    type: "line",
    data: {
      labels: state.monthlySales.map((_, i) => monthName(i)),
      datasets: [
        {
          label: "Sales",
          data: state.monthlySales,
          borderColor: "#3dd598",
          backgroundColor: "rgba(61, 213, 152, 0.2)",
          fill: true,
          tension: 0.35,
        },
      ],
    },
    options: {
      plugins: { legend: { display: false } },
      scales: {
        y: {
          ticks: {
            callback: (value) => `₹${value}`,
          },
        },
      },
    },
  });
}

function updateStats() {
  const orderCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  dom.statOrders.textContent = orderCount;
  const totalSales = state.monthlySales.reduce((sum, val) => sum + val, 0);
  dom.statSales.textContent = formatCurrency(totalSales);
  dom.statItems.textContent = state.items.length;
}

function completeSale() {
  if (!state.cart.length) {
    showToast("Cart is empty", "error");
    return;
  }
  const subtotal = state.cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;
  const month = new Date().getMonth();
  state.monthlySales[month] += total;
  localStorage.setItem(storageKeys.sales, JSON.stringify(state.monthlySales));
  renderSales();
  clearCart();
  showToast(`Sale recorded (${formatCurrency(total)})`, "success");
}

function monthName(index) {
  return new Date(0, index).toLocaleString("en", { month: "short" });
}

function seedReport() {
  state.monthlySales = state.monthlySales.map(
    () => Math.round(Math.random() * 50000 + 15000)
  );
  localStorage.setItem(storageKeys.sales, JSON.stringify(state.monthlySales));
  renderSales();
  showToast("Sample data added", "success");
}

function showToast(message, type = "success") {
  dom.toast.textContent = message;
  dom.toast.className = `toast ${type}`;
  dom.toast.show();
  setTimeout(() => dom.toast.close(), 2000);
}

