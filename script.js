/* ============================================
   PIZZA MASTER – COMPLETE JAVASCRIPT
   ============================================ */

// =============================================
//  DATA: MENU ITEMS
// =============================================
const menuItems = [
  // PIZZAS
  {
    id: 1,
    category: "pizza",
    name: "The Classic Pepperoni",
    desc: "Loaded with premium pepperoni, mozzarella, and our signature tomato sauce on a stone-baked crust.",
    price: 14.99,
    badge: "Best Seller",
    img: "https://novellum-filestore-mcp.s3.us-east-2.amazonaws.com/atxp:atxp_acct_rHb3ud7GM4MRvGxvklNWC/92fc5a32-9286-4607-a5ee-08131fb2db94.png"
  },
  {
    id: 2,
    category: "pizza",
    name: "BBQ Chicken Blaze",
    desc: "Smoky BBQ sauce, grilled chicken, red onions, jalapeños, and cheddar blend. A fiery favorite.",
    price: 16.49,
    badge: "Spicy 🔥",
    img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80"
  },
  {
    id: 3,
    category: "pizza",
    name: "Margherita Supreme",
    desc: "San Marzano tomatoes, fresh buffalo mozzarella, basil leaves, extra virgin olive oil. Simple perfection.",
    price: 13.49,
    badge: "Veggie",
    img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80"
  },
  {
    id: 4,
    category: "pizza",
    name: "Meat Lovers Inferno",
    desc: "Pepperoni, beef sausage, ham, bacon bits, mozzarella on a thick crispy crust. For the carnivores.",
    price: 18.99,
    badge: "New",
    img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80"
  },
  {
    id: 5,
    category: "pizza",
    name: "Garden Harvest",
    desc: "Bell peppers, mushrooms, black olives, red onions, cherry tomatoes, and four-cheese blend.",
    price: 13.99,
    badge: "Veggie",
    img: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600&q=80"
  },
  {
    id: 6,
    category: "pizza",
    name: "Truffle Mushroom Melt",
    desc: "White truffle oil base, assorted wild mushrooms, gruyère, parmesan, fresh thyme. Premium pick.",
    price: 19.99,
    badge: "Premium ✨",
    img: "https://images.unsplash.com/photo-1528137871618-79d2761e3fd5?w=600&q=80"
  },
  {
    id: 7,
    category: "pizza",
    name: "Buffalo Ranch Chicken",
    desc: "Creamy ranch base, buffalo chicken tenders, celery, blue cheese crumbles, mozzarella.",
    price: 17.49,
    badge: "Fan Fav",
    img: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=600&q=80"
  },
  // DEALS / COMBOS
  {
    id: 8,
    category: "deals",
    name: "Family Feast Box",
    desc: "2 Large Pizzas + Garlic Bread + 4 Drinks. Perfect for a night in with the whole family.",
    price: 39.99,
    badge: "Combo 💥",
    img: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=600&q=80"
  },
  {
    id: 9,
    category: "deals",
    name: "Date Night Duo",
    desc: "2 Medium Pizzas + Creamy Pasta + Dessert Brownie. The perfect date night sorted.",
    price: 29.99,
    badge: "Combo 💥",
    img: "https://images.unsplash.com/photo-1555072956-7758afb20e8f?w=600&q=80"
  },
  {
    id: 10,
    category: "deals",
    name: "Solo Snack Pack",
    desc: "1 Personal Pizza + Loaded Fries + Any Drink. Quick lunch or dinner sorted fast.",
    price: 14.99,
    badge: "Value Pick",
    img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600&q=80"
  },
  // SIDES
  {
    id: 11,
    category: "sides",
    name: "Garlic Bread Sticks",
    desc: "Buttery, garlicky breadsticks sprinkled with parmesan and herbs. Served with marinara dip.",
    price: 5.49,
    badge: "",
    img: "https://images.unsplash.com/photo-1619531040576-f9416740661b?w=600&q=80"
  },
  {
    id: 12,
    category: "sides",
    name: "Loaded Cheese Fries",
    desc: "Crispy golden fries smothered in nacho cheese sauce, jalapeños, and sour cream.",
    price: 6.99,
    badge: "Popular",
    img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=80"
  },
  {
    id: 13,
    category: "sides",
    name: "Chicken Wings (6pc)",
    desc: "Crispy wings tossed in your choice of buffalo, honey garlic, or BBQ sauce.",
    price: 9.99,
    badge: "Must Try",
    img: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=600&q=80"
  },
  // DRINKS
  {
    id: 14,
    category: "drinks",
    name: "Classic Coca-Cola",
    desc: "Chilled Coca-Cola, 500ml. The perfect companion to your pizza feast.",
    price: 2.49,
    badge: "",
    img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600&q=80"
  },
  {
    id: 15,
    category: "drinks",
    name: "Fresh Lemonade",
    desc: "House-made fresh lemonade with mint. Refreshing, tangy, and perfectly balanced.",
    price: 3.49,
    badge: "Fresh",
    img: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=600&q=80"
  },
  {
    id: 16,
    category: "drinks",
    name: "Mango Lassi",
    desc: "Creamy mango and yogurt smoothie with a hint of cardamom. A tropical delight.",
    price: 4.49,
    badge: "Seasonal",
    img: "https://images.unsplash.com/photo-1571805341302-7e1e4a9cf5c5?w=600&q=80"
  }
];

// =============================================
//  DATA: DEALS (for deals section)
// =============================================
const dealsData = [
  {
    name: "Pizza + Drink Combo",
    desc: "Any regular pizza + 2 drinks. Perfect for two!",
    price: 19.99,
    oldPrice: 26.00,
    save: "Save $6",
    badge: "⚡ Flash Deal",
    img: "https://novellum-filestore-mcp.s3.us-east-2.amazonaws.com/atxp:atxp_acct_rHb3ud7GM4MRvGxvklNWC/92fc5a32-9286-4607-a5ee-08131fb2db94.png",
    itemId: 8
  },
  {
    name: "Tuesday Triple Deal",
    desc: "3 medium pizzas every Tuesday at a massive discount.",
    price: 32.99,
    oldPrice: 48.00,
    save: "Save $15",
    badge: "🗓️ Tuesday Special",
    img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80",
    itemId: 9
  },
  {
    name: "Lunch Express",
    desc: "Personal pizza + garlic bread + drink. Ready in 15 mins.",
    price: 11.99,
    oldPrice: 16.50,
    save: "Save $4.5",
    badge: "🕐 Lunch Only",
    img: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=400&q=80",
    itemId: 10
  }
];

// =============================================
//  CART STATE
// =============================================
let cart = JSON.parse(localStorage.getItem("pm_cart") || "[]");

// =============================================
//  LOADER
// =============================================
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hidden");
  }, 2000);
});

// =============================================
//  INIT
// =============================================
document.addEventListener("DOMContentLoaded", () => {
  lucide.createIcons();
  renderMenu("all");
  renderDeals();
  updateCartUI();
  initNavbar();
  initMobileMenu();
  initCartSidebar();
  initCheckout();
  initCategoryFilter();
  initScrollAnimations();
  initActiveNavOnScroll();
});

// =============================================
//  NAVBAR: Scroll effect
// =============================================
function initNavbar() {
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
  });
}

// =============================================
//  MOBILE MENU
// =============================================
function initMobileMenu() {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("open");
  });
  navLinks.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navLinks.classList.remove("open");
    });
  });
}

// =============================================
//  RENDER MENU
// =============================================
function renderMenu(category) {
  const grid = document.getElementById("menuGrid");
  const filtered = category === "all"
    ? menuItems
    : menuItems.filter(i => i.category === category);

  grid.innerHTML = "";
  filtered.forEach((item, idx) => {
    const card = document.createElement("div");
    card.className = "menu-card";
    card.style.animationDelay = `${idx * 60}ms`;
    card.innerHTML = `
      <div class="menu-card-img-wrap">
        <img src="${item.img}" alt="${item.name}" class="menu-card-img" loading="lazy"
          onerror="this.src='https://novellum-filestore-mcp.s3.us-east-2.amazonaws.com/atxp:atxp_acct_rHb3ud7GM4MRvGxvklNWC/92fc5a32-9286-4607-a5ee-08131fb2db94.png'"/>
        ${item.badge ? `<span class="menu-card-badge">${item.badge}</span>` : ""}
      </div>
      <div class="menu-card-body">
        <div class="menu-card-name">${item.name}</div>
        <div class="menu-card-desc">${item.desc}</div>
        <div class="menu-card-footer">
          <span class="menu-card-price">$${item.price.toFixed(2)}</span>
          <button class="add-btn" data-id="${item.id}" title="Add to cart">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          </button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  // Attach add-to-cart listeners
  grid.querySelectorAll(".add-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      addToCart(id);
      btn.style.transform = "scale(1.3) rotate(90deg)";
      setTimeout(() => { btn.style.transform = ""; }, 300);
    });
  });
}

// =============================================
//  RENDER DEALS SECTION
// =============================================
function renderDeals() {
  const grid = document.getElementById("dealsGrid");
  dealsData.forEach(deal => {
    const card = document.createElement("div");
    card.className = "deal-card";
    card.setAttribute("data-animate", "fade-up");
    card.innerHTML = `
      <img src="${deal.img}" alt="${deal.name}" class="deal-card-img"
        onerror="this.src='https://novellum-filestore-mcp.s3.us-east-2.amazonaws.com/atxp:atxp_acct_rHb3ud7GM4MRvGxvklNWC/92fc5a32-9286-4607-a5ee-08131fb2db94.png'"/>
      <div class="deal-info">
        <span class="deal-badge">${deal.badge}</span>
        <div class="deal-name">${deal.name}</div>
        <div class="deal-desc">${deal.desc}</div>
        <div class="deal-price-row">
          <div>
            <span class="deal-price">$${deal.price.toFixed(2)}</span>
            <span class="deal-old-price">$${deal.oldPrice.toFixed(2)}</span>
          </div>
          <div style="display:flex;align-items:center;gap:0.5rem">
            <span class="deal-save">${deal.save}</span>
            <button class="add-btn" data-id="${deal.itemId}" style="width:36px;height:36px">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            </button>
          </div>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  grid.querySelectorAll(".add-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      addToCart(id);
    });
  });
}

// =============================================
//  CATEGORY FILTER
// =============================================
function initCategoryFilter() {
  const btns = document.querySelectorAll(".filter-btn");
  btns.forEach(btn => {
    btn.addEventListener("click", () => {
      btns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderMenu(btn.dataset.cat);
    });
  });
}

// =============================================
//  CART LOGIC
// =============================================
function addToCart(id) {
  const item = menuItems.find(i => i.id === id);
  if (!item) return;
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showToast(`🍕 ${item.name} added to cart!`);
  animateCartBadge();
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  saveCart();
  updateCartUI();
}

function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else { saveCart(); updateCartUI(); }
}

function clearCart() {
  cart = [];
  saveCart();
  updateCartUI();
}

function saveCart() {
  localStorage.setItem("pm_cart", JSON.stringify(cart));
}

function getSubtotal() {
  return cart.reduce((sum, i) => sum + i.price * i.qty, 0);
}

function getTotal() {
  return getSubtotal() + (cart.length > 0 ? 2.99 : 0);
}

// =============================================
//  UPDATE CART UI
// =============================================
function updateCartUI() {
  const totalQty = cart.reduce((s, i) => s + i.qty, 0);

  // Badge
  const badge = document.getElementById("cartBadge");
  badge.textContent = totalQty;

  // Cart items
  const cartItemsEl = document.getElementById("cartItems");
  const cartEmpty = document.getElementById("cartEmpty");
  const cartFooter = document.getElementById("cartFooter");
  cartItemsEl.innerHTML = "";

  if (cart.length === 0) {
    cartEmpty.style.display = "block";
    cartFooter.style.display = "none";
  } else {
    cartEmpty.style.display = "none";
    cartFooter.style.display = "block";
    cart.forEach(item => {
      const el = document.createElement("div");
      el.className = "cart-item";
      el.innerHTML = `
        <img src="${item.img}" alt="${item.name}" class="cart-item-img"
          onerror="this.src='https://novellum-filestore-mcp.s3.us-east-2.amazonaws.com/atxp:atxp_acct_rHb3ud7GM4MRvGxvklNWC/92fc5a32-9286-4607-a5ee-08131fb2db94.png'"/>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
          <div class="cart-item-controls">
            <button class="qty-btn" data-id="${item.id}" data-delta="-1">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" data-id="${item.id}" data-delta="1">+</button>
          </div>
        </div>
        <button class="cart-item-delete" data-id="${item.id}">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/></svg>
        </button>
      `;
      cartItemsEl.appendChild(el);
    });

    // Listeners
    cartItemsEl.querySelectorAll(".qty-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        changeQty(parseInt(btn.dataset.id), parseInt(btn.dataset.delta));
      });
    });
    cartItemsEl.querySelectorAll(".cart-item-delete").forEach(btn => {
      btn.addEventListener("click", () => removeFromCart(parseInt(btn.dataset.id)));
    });
  }

  // Totals
  const sub = getSubtotal();
  const total = getTotal();
  document.getElementById("cartSubtotal").textContent = `$${sub.toFixed(2)}`;
  document.getElementById("cartTotal").textContent = `$${total.toFixed(2)}`;

  // Mobile bar
  const mobBar = document.getElementById("mobileOrderBar");
  document.getElementById("mobCartCount").textContent = `${totalQty} item${totalQty !== 1 ? "s" : ""}`;
  document.getElementById("mobCartTotal").textContent = `$${total.toFixed(2)}`;
  mobBar.style.display = totalQty > 0 ? "flex" : "none";

  // Modal total
  document.getElementById("modalTotal").textContent = `$${total.toFixed(2)}`;
}

// =============================================
//  CART SIDEBAR
// =============================================
function initCartSidebar() {
  const toggle = document.getElementById("cartToggle");
  const sidebar = document.getElementById("cartSidebar");
  const overlay = document.getElementById("cartOverlay");
  const close = document.getElementById("cartClose");
  const clearBtn = document.getElementById("clearCartBtn");
  const mobBtn = document.getElementById("mobCheckoutBtn");

  const open = () => { sidebar.classList.add("open"); overlay.classList.add("open"); document.body.style.overflow = "hidden"; };
  const close_ = () => { sidebar.classList.remove("open"); overlay.classList.remove("open"); document.body.style.overflow = ""; };

  toggle.addEventListener("click", open);
  close.addEventListener("click", close_);
  overlay.addEventListener("click", close_);
  if (mobBtn) mobBtn.addEventListener("click", open);
  if (clearBtn) clearBtn.addEventListener("click", () => { clearCart(); showToast("Cart cleared!"); });
}

// =============================================
//  CHECKOUT MODAL
// =============================================
function initCheckout() {
  const checkoutBtn = document.getElementById("checkoutBtn");
  const overlay = document.getElementById("checkoutOverlay");
  const closeBtn = document.getElementById("modalClose");
  const form = document.getElementById("checkoutForm");

  const openModal = () => {
    if (cart.length === 0) { showToast("Your cart is empty!"); return; }
    buildOrderSummary();
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
    // Close cart sidebar
    document.getElementById("cartSidebar").classList.remove("open");
    document.getElementById("cartOverlay").classList.remove("open");
  };
  const closeModal = () => { overlay.classList.remove("open"); document.body.style.overflow = ""; };

  checkoutBtn.addEventListener("click", openModal);
  closeBtn.addEventListener("click", closeModal);
  overlay.addEventListener("click", e => { if (e.target === overlay) closeModal(); });

  form.addEventListener("submit", e => {
    e.preventDefault();
    placeWhatsAppOrder();
  });
}

function buildOrderSummary() {
  const el = document.getElementById("orderSummaryMini");
  el.innerHTML = cart.map(i => `
    <div class="order-sum-item">
      <span>${i.qty}x ${i.name}</span>
      <span>$${(i.price * i.qty).toFixed(2)}</span>
    </div>
  `).join("") + `
    <div class="order-sum-item" style="border-top:1px solid #333;margin-top:0.5rem;padding-top:0.5rem;font-weight:700">
      <span style="color:#fff">Total (incl. delivery)</span>
      <span style="color:var(--primary)">$${getTotal().toFixed(2)}</span>
    </div>
  `;
}

// =============================================
//  WHATSAPP ORDER
// =============================================
function placeWhatsAppOrder() {
  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const address = document.getElementById("custAddress").value.trim();
  const notes = document.getElementById("custNotes").value.trim();

  if (!name || !phone || !address) {
    showToast("⚠️ Please fill in all required fields!");
    return;
  }

  const orderLines = cart.map(i => `  • ${i.qty}x ${i.name} — $${(i.price * i.qty).toFixed(2)}`).join("\n");
  const message = `🍕 *NEW ORDER – Pizza Master*\n\n` +
    `👤 *Name:* ${name}\n` +
    `📞 *Phone:* ${phone}\n` +
    `📍 *Address:* ${address}\n` +
    `${notes ? `📝 *Notes:* ${notes}\n` : ""}` +
    `\n*ORDER DETAILS:*\n${orderLines}\n\n` +
    `💵 *Subtotal:* $${getSubtotal().toFixed(2)}\n` +
    `🚗 *Delivery:* $2.99\n` +
    `✅ *TOTAL: $${getTotal().toFixed(2)}*\n\n` +
    `_Sent from Pizza Master website_`;

  const whatsappNumber = "15557499201"; // Replace with real number
  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");

  // Clear cart
  clearCart();
  document.getElementById("checkoutOverlay").classList.remove("open");
  document.body.style.overflow = "";
  document.getElementById("checkoutForm").reset();
  showToast("🎉 Order sent to WhatsApp!");
}

// =============================================
//  TOAST NOTIFICATION
// =============================================
function showToast(msg) {
  const toast = document.getElementById("toast");
  document.getElementById("toastMsg").textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

// =============================================
//  CART BADGE ANIMATION
// =============================================
function animateCartBadge() {
  const badge = document.getElementById("cartBadge");
  badge.classList.remove("bounce");
  void badge.offsetWidth;
  badge.classList.add("bounce");
}

// =============================================
//  SCROLL ANIMATIONS (Intersection Observer)
// =============================================
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add("animated");
        }, parseInt(delay));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

  document.querySelectorAll("[data-animate]").forEach(el => observer.observe(el));
}

// =============================================
//  ACTIVE NAV ON SCROLL
// =============================================
function initActiveNavOnScroll() {
  const sections = document.querySelectorAll("section[id], div[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute("id");
    });
    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) link.classList.add("active");
    });
  });
}

// =============================================
//  RE-INIT LUCIDE after dynamic renders
// =============================================
const origRenderMenu = renderMenu;
window.addEventListener("DOMContentLoaded", () => {
  // Re-run lucide after full render
  setTimeout(() => lucide.createIcons(), 100);
});