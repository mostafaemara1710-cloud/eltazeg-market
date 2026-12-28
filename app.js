(() => {
  const CART_STORAGE_KEY = "eltazeg_market_cart_v1";
  const config = window.STORE_CONFIG;
  const categories = window.CATEGORIES;
  const products = window.PRODUCTS;
  const svgs = window.PRODUCT_SVGS;

  const state = {
    category: "all",
    search: "",
    offersOnly: false,
    sort: "featured",
    cart: loadCart(),
    checkoutStep: "cart", // cart | form | success
    lastOrder: null,
  };

  // DOM References
  const el = {
    brandHome: document.getElementById("brandHome"),
    searchInput: document.getElementById("searchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    categoryChips: document.getElementById("categoryChips"),
    resultsTitle: document.getElementById("resultsTitle"),
    resultsCount: document.getElementById("resultsCount"),
    offersOnlyToggle: document.getElementById("offersOnlyToggle"),
    sortSelect: document.getElementById("sortSelect"),
    productsGrid: document.getElementById("productsGrid"),
    productsSection: document.getElementById("productsSection"),
    emptyState: document.getElementById("emptyState"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    heroShopBtn: document.getElementById("heroShopBtn"),
    heroOffersBtn: document.getElementById("heroOffersBtn"),
    openCartBtn: document.getElementById("openCartBtn"),
    closeCartBtn: document.getElementById("closeCartBtn"),
    cartOverlay: document.getElementById("cartOverlay"),
    cartItemsContainer: document.getElementById("cartItemsContainer"),
    cartFooter: document.getElementById("cartFooter"),
    clearCartBtn: document.getElementById("clearCartBtn"),
    drawerItemCount: document.getElementById("drawerItemCount"),
    deliveryBanner: document.getElementById("deliveryBanner"),
    deliveryBannerText: document.getElementById("deliveryBannerText"),
    deliveryProgressFill: document.getElementById("deliveryProgressFill"),
    cartSubtotal: document.getElementById("cartSubtotal"),
    cartDeliveryFee: document.getElementById("cartDeliveryFee"),
    cartGrandTotal: document.getElementById("cartGrandTotal"),
    proceedCheckoutBtn: document.getElementById("proceedCheckoutBtn"),
    headerCartBadge: document.getElementById("headerCartBadge"),
    headerCartTotal: document.getElementById("headerCartTotal"),
    mobileCartBadge: document.getElementById("mobileCartBadge"),
    navHomeBtn: document.getElementById("navHomeBtn"),
    navOffersBtn: document.getElementById("navOffersBtn"),
    navCartBtn: document.getElementById("navCartBtn"),
    productOverlay: document.getElementById("productOverlay"),
    productModalBody: document.getElementById("productModalBody"),
    closeProductModal: document.getElementById("closeProductModal"),
    toast: document.getElementById("toast"),
  };

  let toastTimer = null;

  function loadCart() {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : {};
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart));
    } catch {
      // Ignore storage errors
    }
  }

  function formatPrice(value) {
    return `${Number(value).toLocaleString("ar-EG")} ${config.currency}`;
  }

  function getDiscountPercent(product) {
    if (!product.oldPrice || product.oldPrice <= product.price) return 0;
    return Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
  }

  function getProductSvg(art) {
    return svgs[art] || svgs.grocery;
  }

  function showToast(message) {
    el.toast.textContent = message;
    el.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.hidden = true;
    }, 2200);
  }

  function getCategoryCount(catId) {
    if (catId === "all") return products.length;
    return products.filter((p) => p.category === catId).length;
  }

  function renderCategories() {
    el.categoryChips.innerHTML = categories
      .map(
        (cat) => `
      <button
        type="button"
        class="chip ${state.category === cat.id ? "active" : ""}"
        data-category="${cat.id}"
        role="tab"
        aria-selected="${state.category === cat.id}"
      >
        <span>${cat.label}</span>
        <span class="chip-count">${getCategoryCount(cat.id)}</span>
      </button>
    `
      )
      .join("");
  }

  function getFilteredProducts() {
    const query = state.search.trim().toLowerCase();
    let list = products.filter((p) => {
      if (state.category !== "all" && p.category !== state.category) return false;
      if (state.offersOnly && !p.oldPrice) return false;
      if (query) {
        const hay = `${p.name} ${p.brand} ${p.unit} ${p.description}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    switch (state.sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "discount":
        list.sort((a, b) => getDiscountPercent(b) - getDiscountPercent(a));
        break;
      default:
        list.sort((a, b) => Number(b.featured) - Number(a.featured));
        break;
    }

    return list;
  }

  function renderProducts() {
    const list = getFilteredProducts();
    const activeCat = categories.find((c) => c.id === state.category);
    el.resultsTitle.textContent = state.offersOnly
      ? `${activeCat ? activeCat.label : "المنتجات"} — عروض اليوم`
      : activeCat && activeCat.id !== "all"
      ? activeCat.label
      : "جميع المنتجات";
    el.resultsCount.textContent = `${list.length} منتج`;

    if (list.length === 0) {
      el.productsGrid.innerHTML = "";
      el.emptyState.hidden = false;
      return;
    }

    el.emptyState.hidden = true;
    el.productsGrid.innerHTML = list
      .map((p) => {
        const discount = getDiscountPercent(p);
        const qty = state.cart[p.id] || 0;
        return `
        <article class="product-card" data-id="${p.id}">
          <div class="product-media" style="background: ${p.bg}" data-action="open-modal" data-id="${p.id}">
            ${discount > 0 ? `<span class="discount-badge">خصم ${discount}%</span>` : ""}
            ${p.status === "محدود" ? `<span class="limited-badge">محدود</span>` : ""}
            ${p.fresh ? `<span class="fresh-badge">طازج</span>` : ""}
            ${getProductSvg(p.art)}
          </div>
          <div class="product-body">
            <div class="product-meta">
              <span class="product-brand">${p.brand}</span>
              <span>${p.unit}</span>
            </div>
            <h3 class="product-name" data-action="open-modal" data-id="${p.id}">${p.name}</h3>
            <div class="product-footer">
              <div class="price-box">
                <span class="price-current">${formatPrice(p.price)}</span>
                ${p.oldPrice ? `<span class="price-old">${formatPrice(p.oldPrice)}</span>` : ""}
              </div>
              ${
                qty > 0
                  ? `
                <div class="qty-stepper" aria-label="الكمية في السلة">
                  <button type="button" class="qty-btn" data-action="inc" data-id="${p.id}" aria-label="زيادة الكمية">+</button>
                  <span class="qty-value">${qty}</span>
                  <button type="button" class="qty-btn" data-action="dec" data-id="${p.id}" aria-label="تقليل الكمية">−</button>
                </div>`
                  : `<button type="button" class="add-btn" data-action="add" data-id="${p.id}">+ أضف</button>`
              }
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  function getCartStats() {
    let totalItems = 0;
    let subtotal = 0;
    const entries = [];

    for (const [id, qty] of Object.entries(state.cart)) {
      if (qty <= 0) continue;
      const product = products.find((p) => p.id === id);
      if (!product) continue;
      totalItems += qty;
      subtotal += product.price * qty;
      entries.push({ product, qty });
    }

    const deliveryFee =
      subtotal === 0 || subtotal >= config.freeDeliveryThreshold ? 0 : config.deliveryFee;
    const grandTotal = subtotal + deliveryFee;

    return { totalItems, subtotal, deliveryFee, grandTotal, entries };
  }

  function updateCartBadges() {
    const { totalItems, subtotal } = getCartStats();
    el.headerCartTotal.textContent = formatPrice(subtotal);
    if (totalItems > 0) {
      el.headerCartBadge.hidden = false;
      el.headerCartBadge.textContent = String(totalItems);
      el.mobileCartBadge.hidden = false;
      el.mobileCartBadge.textContent = String(totalItems);
    } else {
      el.headerCartBadge.hidden = true;
      el.mobileCartBadge.hidden = true;
    }
  }

  function addToCart(productId, delta = 1) {
    const current = state.cart[productId] || 0;
    const next = Math.max(0, current + delta);
    if (next === 0) {
      delete state.cart[productId];
    } else {
      state.cart[productId] = next;
    }
    saveCart();
    updateCartBadges();
    renderProducts();
    if (!el.cartOverlay.hidden) {
      renderCartDrawer();
    }
    if (delta > 0 && current === 0) {
      const p = products.find((item) => item.id === productId);
      if (p) showToast(`تمت إضافة "${p.name}" إلى السلة`);
    }
  }

  function openProductModal(productId) {
    const p = products.find((item) => item.id === productId);
    if (!p) return;
    const discount = getDiscountPercent(p);
    const cat = categories.find((c) => c.id === p.category);
    const qty = state.cart[p.id] || 0;

    el.productModalBody.innerHTML = `
      <div class="modal-media" style="background: ${p.bg}">
        ${discount > 0 ? `<span class="discount-badge">خصم ${discount}%</span>` : ""}
        ${p.status === "محدود" ? `<span class="limited-badge">محدود</span>` : ""}
        ${p.fresh ? `<span class="fresh-badge">طازج يومياً</span>` : ""}
        ${getProductSvg(p.art)}
      </div>
      <div class="modal-meta-row">
        <span class="pill-tag">${cat ? cat.label : ""}</span>
        <span class="pill-tag neutral">${p.brand}</span>
        <span class="pill-tag neutral">${p.unit}</span>
        <span class="pill-tag neutral">${p.id}</span>
      </div>
      <h2 class="modal-title" id="modalTitle">${p.name}</h2>
      <p class="modal-desc">${p.description}</p>
      <div class="modal-info-grid">
        <div class="info-box">
          <span class="info-box-label">حالة التوفر</span>
          <span class="info-box-value">${p.status || "متوفر"}${typeof p.stock === "number" ? ` (${p.stock})` : ""}</span>
        </div>
        <div class="info-box">
          <span class="info-box-label">طريقة الحفظ</span>
          <span class="info-box-value">${p.storage}</span>
        </div>
      </div>
      <div class="modal-footer">
        <div class="price-box modal-price">
          <span class="price-current">${formatPrice(p.price)}</span>
          ${p.oldPrice ? `<span class="price-old">${formatPrice(p.oldPrice)}</span>` : ""}
        </div>
        <div id="modalCartAction">
          ${renderModalCartAction(p.id, qty)}
        </div>
      </div>
    `;

    el.productOverlay.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function renderModalCartAction(productId, qty) {
    if (qty > 0) {
      return `
        <div class="qty-stepper" style="height:44px;padding:0 8px;gap:10px">
          <button type="button" class="qty-btn" data-modal-action="inc" data-id="${productId}">+</button>
          <span class="qty-value">${qty}</span>
          <button type="button" class="qty-btn" data-modal-action="dec" data-id="${productId}">−</button>
        </div>`;
    }
    return `<button type="button" class="btn btn-primary" data-modal-action="add" data-id="${productId}">إضافة إلى السلة</button>`;
  }

  function closeProductModal() {
    el.productOverlay.hidden = true;
    document.body.style.overflow = "";
  }

  function renderCartDrawer() {
    const { totalItems, subtotal, deliveryFee, grandTotal, entries } = getCartStats();
    el.drawerItemCount.textContent =
      totalItems === 0 ? "السلة فارغة" : `${totalItems} منتج${totalItems > 2 && totalItems <= 10 ? "ات" : ""}`;

    const remaining = Math.max(0, config.freeDeliveryThreshold - subtotal);
    const pct = Math.min(100, Math.round((subtotal / config.freeDeliveryThreshold) * 100));
    el.deliveryProgressFill.style.width = `${pct}%`;

    if (subtotal === 0) {
      el.deliveryBannerText.textContent = `توصيل مجاني للطلبات فوق ${formatPrice(config.freeDeliveryThreshold)}`;
    } else if (remaining > 0) {
      el.deliveryBannerText.textContent = `أضف منتجات بقيمة ${formatPrice(remaining)} للحصول على توصيل مجاني!`;
    } else {
      el.deliveryBannerText.textContent = "مبروك! طلبك مؤهل للتوصيل المجاني 🎉";
    }

    if (state.checkoutStep === "success" && state.lastOrder) {
      el.deliveryBanner.hidden = true;
      el.clearCartBtn.hidden = true;
      el.cartFooter.hidden = true;
      el.cartItemsContainer.innerHTML = `
        <div class="order-success">
          <div class="success-circle" aria-hidden="true">✓</div>
          <h3>تم تسجيل طلبك بنجاح!</h3>
          <span class="order-code">رقم الطلب: ${state.lastOrder.code}</span>
          <p style="font-size:14px;color:var(--text-secondary)">سيتم التواصل معك قريباً لتأكيد موعد التوصيل خلال 45 دقيقة.</p>
          <div class="order-summary-box">${state.lastOrder.summary}</div>
          <button type="button" class="btn btn-primary btn-block" id="copyOrderSummaryBtn">نسخ تفاصيل الطلب</button>
          <button type="button" class="btn" style="background:var(--surface-alt);width:100%" id="continueShoppingBtn">متابعة التسوق</button>
        </div>
      `;
      return;
    }

    el.deliveryBanner.hidden = false;

    if (entries.length === 0) {
      el.clearCartBtn.hidden = true;
      el.cartFooter.hidden = true;
      el.cartItemsContainer.innerHTML = `
        <div class="cart-empty">
          <svg viewBox="0 0 64 64" width="60" height="60" fill="none" style="margin:0 auto">
            <circle cx="32" cy="32" r="28" fill="#e8f5ee"/>
            <path d="M18 22h32l-3.5 18H21.5L18 22Z" stroke="#0d7a4a" stroke-width="2.5" stroke-linejoin="round"/>
            <path d="M18 22l-2-6h-5" stroke="#0d7a4a" stroke-width="2.5" stroke-linecap="round"/>
            <circle cx="26" cy="46" r="2.5" fill="#0d7a4a"/>
            <circle cx="42" cy="46" r="2.5" fill="#0d7a4a"/>
          </svg>
          <h3>سلة التسوق فارغة</h3>
          <p>أضف الأجبان والألبان ومقاضي البيت التي تحتاجها لتبدأ طلبك.</p>
        </div>
      `;
      return;
    }

    if (state.checkoutStep === "form") {
      el.clearCartBtn.hidden = true;
      el.cartFooter.hidden = true;
      el.cartItemsContainer.innerHTML = `
        <form class="checkout-form" id="checkoutForm">
          <button type="button" class="text-btn" id="backToCartBtn" style="align-self:flex-start;color:var(--primary)">← العودة لتعديل السلة</button>
          <div class="form-group">
            <label for="custName">الاسم بالكامل</label>
            <input id="custName" name="name" type="text" class="form-control" placeholder="مثال: أحمد محمد" required />
          </div>
          <div class="form-group">
            <label for="custPhone">رقم الموبايل</label>
            <input id="custPhone" name="phone" type="tel" class="form-control" placeholder="01xxxxxxxxx" required />
          </div>
          <div class="form-group">
            <label for="custAddress">العنوان بالتفصيل</label>
            <textarea id="custAddress" name="address" rows="2" class="form-control" placeholder="الحي، الشارع، رقم العمارة والشقة" required></textarea>
          </div>
          <div class="form-group">
            <label for="custNotes">ملاحظات إضافية (اختياري)</label>
            <input id="custNotes" name="notes" type="text" class="form-control" placeholder="مثال: تقطيع الجبنة رفيع / بدون كيس إضافي" />
          </div>
          <div class="summary-rows" style="background:var(--bg);padding:12px;border-radius:12px;border:1px solid var(--border)">
            <div class="summary-row"><span>المجموع الفرعي</span><strong>${formatPrice(subtotal)}</strong></div>
            <div class="summary-row"><span>التوصيل</span><strong>${deliveryFee === 0 ? "مجاني" : formatPrice(deliveryFee)}</strong></div>
            <div class="summary-row total-row"><span>الإجمالي عند الاستلام</span><strong>${formatPrice(grandTotal)}</strong></div>
          </div>
          <button type="submit" class="btn btn-primary btn-block">تأكيد الطلب الآن</button>
        </form>
      `;
      return;
    }

    el.clearCartBtn.hidden = false;
    el.cartFooter.hidden = false;
    el.cartSubtotal.textContent = formatPrice(subtotal);
    el.cartDeliveryFee.textContent = deliveryFee === 0 ? "مجاني" : formatPrice(deliveryFee);
    el.cartGrandTotal.textContent = formatPrice(grandTotal);

    el.cartItemsContainer.innerHTML = entries
      .map(
        ({ product: p, qty }) => `
      <div class="cart-item">
        <div class="cart-item-img" style="background:${p.bg}">
          ${getProductSvg(p.art)}
        </div>
        <div class="cart-item-info">
          <div class="cart-item-name">${p.name}</div>
          <div class="cart-item-unit">${p.unit} • ${formatPrice(p.price)}</div>
          <div class="cart-item-price">${formatPrice(p.price * qty)}</div>
        </div>
        <div class="cart-item-actions">
          <div class="qty-stepper">
            <button type="button" class="qty-btn" data-cart-action="inc" data-id="${p.id}" aria-label="زيادة">+</button>
            <span class="qty-value">${qty}</span>
            <button type="button" class="qty-btn" data-cart-action="dec" data-id="${p.id}" aria-label="تقليل">−</button>
          </div>
          <button type="button" class="remove-item-btn" data-cart-action="remove" data-id="${p.id}">حذف</button>
        </div>
      </div>`
      )
      .join("");
  }

  function openCartDrawer() {
    if (state.checkoutStep === "success" && Object.keys(state.cart).length === 0) {
      state.checkoutStep = "cart";
    }
    renderCartDrawer();
    el.cartOverlay.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeCartDrawer() {
    el.cartOverlay.hidden = true;
    document.body.style.overflow = "";
    if (state.checkoutStep === "success") {
      state.checkoutStep = "cart";
    }
  }

  function updateMobileNavActive(mode) {
    el.navHomeBtn.classList.toggle("active", mode === "home");
    el.navOffersBtn.classList.toggle("active", mode === "offers");
  }

  function resetFilters() {
    state.category = "all";
    state.search = "";
    state.offersOnly = false;
    state.sort = "featured";
    el.searchInput.value = "";
    el.clearSearchBtn.hidden = true;
    el.offersOnlyToggle.checked = false;
    el.sortSelect.value = "featured";
    updateMobileNavActive("home");
    renderCategories();
    renderProducts();
  }

  // Event Listeners
  el.categoryChips.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-category]");
    if (!btn) return;
    state.category = btn.dataset.category;
    renderCategories();
    renderProducts();
  });

  el.searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    el.clearSearchBtn.hidden = state.search.length === 0;
    renderProducts();
  });

  el.clearSearchBtn.addEventListener("click", () => {
    state.search = "";
    el.searchInput.value = "";
    el.clearSearchBtn.hidden = true;
    el.searchInput.focus();
    renderProducts();
  });

  el.offersOnlyToggle.addEventListener("change", (e) => {
    state.offersOnly = e.target.checked;
    updateMobileNavActive(state.offersOnly ? "offers" : "home");
    renderProducts();
  });

  el.sortSelect.addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderProducts();
  });

  el.resetFiltersBtn.addEventListener("click", resetFilters);

  el.brandHome.addEventListener("click", (e) => {
    e.preventDefault();
    resetFilters();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  el.heroShopBtn.addEventListener("click", () => {
    el.productsSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  el.heroOffersBtn.addEventListener("click", () => {
    state.offersOnly = true;
    state.category = "all";
    el.offersOnlyToggle.checked = true;
    updateMobileNavActive("offers");
    renderCategories();
    renderProducts();
    el.productsSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  el.productsGrid.addEventListener("click", (e) => {
    const target = e.target.closest("[data-action]");
    if (!target) return;
    const { action, id } = target.dataset;
    if (action === "open-modal") {
      openProductModal(id);
    } else if (action === "add" || action === "inc") {
      addToCart(id, 1);
    } else if (action === "dec") {
      addToCart(id, -1);
    }
  });

  el.productModalBody.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-modal-action]");
    if (!btn) return;
    const { modalAction, id } = btn.dataset;
    if (modalAction === "add" || modalAction === "inc") {
      addToCart(id, 1);
    } else if (modalAction === "dec") {
      addToCart(id, -1);
    }
    const actionWrap = document.getElementById("modalCartAction");
    if (actionWrap) {
      actionWrap.innerHTML = renderModalCartAction(id, state.cart[id] || 0);
    }
  });

  el.closeProductModal.addEventListener("click", closeProductModal);
  el.productOverlay.addEventListener("click", (e) => {
    if (e.target === el.productOverlay) closeProductModal();
  });

  el.openCartBtn.addEventListener("click", openCartDrawer);
  el.closeCartBtn.addEventListener("click", closeCartDrawer);
  el.cartOverlay.addEventListener("click", (e) => {
    if (e.target === el.cartOverlay) closeCartDrawer();
  });

  el.clearCartBtn.addEventListener("click", () => {
    state.cart = {};
    saveCart();
    updateCartBadges();
    renderProducts();
    renderCartDrawer();
    showToast("تم تفريغ السلة");
  });

  el.proceedCheckoutBtn.addEventListener("click", () => {
    state.checkoutStep = "form";
    renderCartDrawer();
  });

  el.cartItemsContainer.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cart-action]");
    if (btn) {
      const { cartAction, id } = btn.dataset;
      if (cartAction === "inc") addToCart(id, 1);
      else if (cartAction === "dec") addToCart(id, -1);
      else if (cartAction === "remove") {
        delete state.cart[id];
        saveCart();
        updateCartBadges();
        renderProducts();
        renderCartDrawer();
      }
      return;
    }

    if (e.target.closest("#backToCartBtn")) {
      state.checkoutStep = "cart";
      renderCartDrawer();
    } else if (e.target.closest("#continueShoppingBtn")) {
      closeCartDrawer();
    } else if (e.target.closest("#copyOrderSummaryBtn") && state.lastOrder) {
      navigator.clipboard
        ?.writeText(state.lastOrder.summary)
        .then(() => showToast("تم نسخ تفاصيل الطلب بنجاح"))
        .catch(() => showToast("تم تجهيز الطلب بنجاح"));
    }
  });

  el.cartItemsContainer.addEventListener("submit", (e) => {
    if (e.target.id !== "checkoutForm") return;
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const address = String(formData.get("address") || "").trim();
    const notes = String(formData.get("notes") || "").trim();
    const { entries, subtotal, deliveryFee, grandTotal } = getCartStats();
    const code = `TZ-${String(Math.floor(1000 + Math.random() * 9000))}`;

    const lines = entries.map(
      ({ product, qty }) => `• ${product.name} (${qty} × ${product.price} ج.م)`
    );
    const summary = [
      `طلب رقم: ${code}`,
      `الاسم: ${name}`,
      `الموبايل: ${phone}`,
      `العنوان: ${address}`,
      notes ? `ملاحظات: ${notes}` : null,
      "──────────",
      ...lines,
      `المجموع: ${formatPrice(subtotal)}`,
      `التوصيل: ${deliveryFee === 0 ? "مجاني" : formatPrice(deliveryFee)}`,
      `الإجمالي: ${formatPrice(grandTotal)}`,
    ]
      .filter(Boolean)
      .join("\n");

    state.lastOrder = { code, summary };
    state.cart = {};
    state.checkoutStep = "success";
    saveCart();
    updateCartBadges();
    renderProducts();
    renderCartDrawer();
    showToast(`تم تأكيد الطلب ${code}`);
  });

  // Mobile Bottom Nav
  el.navHomeBtn.addEventListener("click", () => {
    resetFilters();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  el.navOffersBtn.addEventListener("click", () => {
    state.offersOnly = true;
    state.category = "all";
    el.offersOnlyToggle.checked = true;
    updateMobileNavActive("offers");
    renderCategories();
    renderProducts();
    el.productsSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  el.navCartBtn.addEventListener("click", openCartDrawer);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!el.productOverlay.hidden) closeProductModal();
      if (!el.cartOverlay.hidden) closeCartDrawer();
    }
  });

  // Register Service Worker
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {
        // Silent fail if blocked locally
      });
    });
  }

  // Deep links: ?cat=dairy  |  ?q=رومي  |  ?p=DR-001
  function applyDeepLink() {
    const params = new URLSearchParams(window.location.search);
    const linked = products.find((item) => item.id === params.get("p"));
    const cat = linked ? linked.category : params.get("cat");
    const query = (params.get("q") || "").trim();
    const validCat = categories.some((c) => c.id === cat);

    if (validCat) state.category = cat;
    if (query) {
      state.search = query;
      el.searchInput.value = query;
      el.clearSearchBtn.hidden = false;
    }

    return { linked, scroll: Boolean(validCat || query) };
  }

  // Initial render
  const deepLink = applyDeepLink();
  renderCategories();
  renderProducts();
  updateCartBadges();
  if (deepLink.scroll) el.productsSection.scrollIntoView({ block: "start" });
  if (deepLink.linked) openProductModal(deepLink.linked.id);
})();
