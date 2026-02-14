const products = [
  {
    id: "cleanser-honey",
    tag: "Cleanser Line",
    title: "Honey Gentle Cleanser",
    desc: "Lifts makeup residue and daily buildup while preserving skin comfort.",
    price: 159,
    cover: "public/jieyanmi/1.jpg",
    gallery: ["public/jieyanmi/1.jpg", "public/jieyanmi/2.jpg", "public/jieyanmi/3.jpg", "public/jieyanmi/4.jpg", "public/jieyanmi/5.jpg"]
  },
  {
    id: "acne-serum",
    tag: "Acne Care Line",
    title: "Balancing Acne Serum",
    desc: "Targets active spots and visible redness for a calmer complexion.",
    price: 219,
    cover: "public/qudou/1.jpg",
    gallery: ["public/qudou/1.jpg", "public/qudou/2.jpg", "public/qudou/3.jpg", "public/qudou/4.jpg", "public/qudou/5.jpg", "public/qudou/6.jpg", "public/qudou/7.jpg", "public/qudou/8.jpg"]
  },
  {
    id: "essence-water",
    tag: "Essence Water Line",
    title: "Micro Essence Water",
    desc: "Delivers layered hydration and improves absorption of next-step products.",
    price: 199,
    cover: "public/jinghuashui/1.jpg",
    gallery: ["public/jinghuashui/1.jpg", "public/jinghuashui/2.jpg", "public/jinghuashui/3.jpg", "public/jinghuashui/4.jpg", "public/jinghuashui/5.jpg", "public/jinghuashui/6.jpg", "public/jinghuashui/7.jpg"]
  },
  {
    id: "essence-oil",
    tag: "Essence Oil Line",
    title: "Radiance Repair Essence Oil",
    desc: "Locks in overnight moisture and revives dry, dull-looking skin.",
    price: 269,
    cover: "public/jinghuayou/1.jpg",
    gallery: ["public/jinghuayou/1.jpg", "public/jinghuayou/2.jpg", "public/jinghuayou/3.jpg", "public/jinghuayou/4.jpg", "public/jinghuayou/5.jpg", "public/jinghuayou/6.jpg", "public/jinghuayou/7.jpg"]
  },
  {
    id: "balm-remover",
    tag: "Cleansing Balm Line",
    title: "Purifying Cleansing Balm",
    desc: "Melts on contact to remove sunscreen and base makeup without tightness.",
    price: 179,
    cover: "public/xiezhuanggao/1.png",
    gallery: ["public/xiezhuanggao/1.png", "public/xiezhuanggao/2.png", "public/xiezhuanggao/3.jpg", "public/xiezhuanggao/4.png", "public/xiezhuanggao/5.jpg", "public/xiezhuanggao/6.jpg", "public/xiezhuanggao/7.png", "public/xiezhuanggao/8.jpg", "public/xiezhuanggao/9.png", "public/xiezhuanggao/10.jpg", "public/xiezhuanggao/12.jpg", "public/xiezhuanggao/13.jpg", "public/xiezhuanggao/14.jpg"]
  }
];

const sceneImages = [
  "public/无文字配图（可用做装修）/01_场景氛围图.jpeg",
  "public/无文字配图（可用做装修）/02_产品特写图.jpeg",
  "public/无文字配图（可用做装修）/05_品牌方向图.jpeg",
  "public/无文字配图（可用做装修）/COS01271-shopify.jpg",
  "public/无文字配图（可用做装修）/COS05954-shopify.jpg",
  "public/无文字配图（可用做装修）/DSC00364-shopify.jpg",
  "public/无文字配图（可用做装修）/YOK01002-shopify.jpg",
  "public/无文字配图（可用做装修）/YOKIA_对角线丝带产品摄影_1.jpg",
  "public/无文字配图（可用做装修）/YOKIA_双手持产品广告摄影.jpg",
  "public/无文字配图（可用做装修）/YOKIA_正面闭眼广告摄影.jpg",
  "public/无文字配图（可用做装修）/YOKIA逆光剪影广告.jpeg"
];

const nightBundle = ["cleanser-honey", "acne-serum", "essence-water", "essence-oil"];
const cart = new Map();

const productGrid = document.getElementById("product-grid");
const ritualGallery = document.getElementById("ritual-gallery");
const masonryGallery = document.getElementById("masonry-gallery");
const cartDrawer = document.getElementById("cart-drawer");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");
const backdrop = document.getElementById("backdrop");
const quickView = document.getElementById("quick-view");
const quickImage = document.getElementById("quick-image");
const quickTag = document.getElementById("quick-tag");
const quickTitle = document.getElementById("quick-title");
const quickDesc = document.getElementById("quick-desc");
const quickPrice = document.getElementById("quick-price");
const quickAdd = document.getElementById("quick-add");
const menuBtn = document.querySelector(".menu-btn");
const siteNav = document.getElementById("site-nav");
const cartBtn = document.querySelector(".cart-btn");
const cartClose = document.getElementById("cart-close");
const quickClose = document.getElementById("quick-close");
const videoToggle = document.getElementById("video-toggle");
const heroVideo = document.getElementById("hero-video");
const heroVideoSrc = document.getElementById("hero-video-src");

let selectedProduct = null;

const toAssetPath = (path) => encodeURI(path);
const currency = (value) => `¥${value.toFixed(0)}`;

function renderProducts() {
  productGrid.innerHTML = products
    .map(
      (item, idx) => `
      <article class="product-card is-in" style="animation-delay:${idx * 80}ms">
        <div class="product-media">
          <img src="${toAssetPath(item.cover)}" alt="${item.title}" loading="lazy" />
        </div>
        <div class="product-body">
          <p class="eyebrow">${item.tag}</p>
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
          <div class="product-meta">
            <span class="product-price">${currency(item.price)}</span>
          </div>
          <div class="card-actions">
            <button type="button" data-action="quick" data-id="${item.id}">Quick View</button>
            <button type="button" data-action="add" data-id="${item.id}">Add to Bag</button>
          </div>
        </div>
      </article>`
    )
    .join("");
}

function renderRitualGallery() {
  const picks = [
    products[0].gallery[1],
    products[2].gallery[2],
    products[3].gallery[3],
    products[4].gallery[2]
  ];
  ritualGallery.innerHTML = picks
    .map((path, i) => `<img src="${toAssetPath(path)}" alt="Night ritual visual ${i + 1}" loading="lazy" />`)
    .join("");
}

function renderMasonryGallery() {
  masonryGallery.innerHTML = sceneImages
    .map(
      (path, idx) => `
      <figure>
        <img src="${toAssetPath(path)}" alt="Brand scene asset ${idx + 1}" loading="lazy" />
      </figure>`
    )
    .join("");
}

function addToCart(productId, qty = 1) {
  const existing = cart.get(productId) || 0;
  cart.set(productId, existing + qty);
  renderCart();
}

function removeFromCart(productId) {
  cart.delete(productId);
  renderCart();
}

function updateQty(productId, delta) {
  const current = cart.get(productId) || 0;
  const next = current + delta;
  if (next <= 0) {
    cart.delete(productId);
  } else {
    cart.set(productId, next);
  }
  renderCart();
}

function renderCart() {
  const items = [...cart.entries()].map(([id, qty]) => {
    const item = products.find((p) => p.id === id);
    return { ...item, qty };
  });

  if (items.length === 0) {
    cartItems.innerHTML = "<p>Your bag is empty. Add your favorite products to get started.</p>";
  } else {
    cartItems.innerHTML = items
      .map(
        (item) => `
      <article class="cart-item">
        <img src="${toAssetPath(item.cover)}" alt="${item.title}" loading="lazy" />
        <div>
          <p><strong>${item.title}</strong></p>
          <p>${currency(item.price)}</p>
          <div class="cart-qty">
            <button type="button" data-cart-action="dec" data-id="${item.id}" aria-label="Decrease quantity">-</button>
            <span>${item.qty}</span>
            <button type="button" data-cart-action="inc" data-id="${item.id}" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <button class="icon-btn" type="button" data-cart-action="remove" data-id="${item.id}" aria-label="Remove item">Remove</button>
      </article>`
      )
      .join("");
  }

  const totalPrice = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);
  cartTotal.textContent = currency(totalPrice);
  cartCount.textContent = String(totalCount);
}

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  backdrop.hidden = false;
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  backdrop.hidden = true;
}

function openQuickView(productId) {
  const item = products.find((p) => p.id === productId);
  if (!item) return;
  selectedProduct = item;
  quickImage.src = toAssetPath(item.gallery[0]);
  quickImage.alt = item.title;
  quickTag.textContent = item.tag;
  quickTitle.textContent = item.title;
  quickDesc.textContent = item.desc;
  quickPrice.textContent = currency(item.price);
  quickView.showModal();
}

function closeQuickView() {
  if (quickView.open) {
    quickView.close();
  }
}

function setupVideo() {
  heroVideoSrc.src = toAssetPath("public/视频内容（英文版）/精华油英文版.m4v");
  heroVideo.load();
  heroVideo.play().catch(() => {
    videoToggle.textContent = "Play Video";
    videoToggle.setAttribute("aria-pressed", "true");
  });
}

function toggleVideo() {
  if (heroVideo.paused) {
    heroVideo.play();
    videoToggle.textContent = "Pause Video";
    videoToggle.setAttribute("aria-pressed", "false");
  } else {
    heroVideo.pause();
    videoToggle.textContent = "Play Video";
    videoToggle.setAttribute("aria-pressed", "true");
  }
}

function setupEvents() {
  productGrid.addEventListener("click", (event) => {
    const target = event.target.closest("button");
    if (!target) return;
    const id = target.dataset.id;
    if (target.dataset.action === "add") {
      addToCart(id);
      openCart();
    }
    if (target.dataset.action === "quick") {
      openQuickView(id);
    }
  });

  cartItems.addEventListener("click", (event) => {
    const target = event.target.closest("button");
    if (!target) return;
    const id = target.dataset.id;
    const action = target.dataset.cartAction;
    if (action === "inc") updateQty(id, 1);
    if (action === "dec") updateQty(id, -1);
    if (action === "remove") removeFromCart(id);
  });

  document.querySelector("[data-bundle='night']").addEventListener("click", () => {
    nightBundle.forEach((id) => addToCart(id));
    openCart();
  });

  quickAdd.addEventListener("click", () => {
    if (!selectedProduct) return;
    addToCart(selectedProduct.id);
    closeQuickView();
    openCart();
  });

  menuBtn.addEventListener("click", () => {
    const expanded = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-expanded", String(!expanded));
    siteNav.classList.toggle("open");
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuBtn.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("open");
    });
  });

  cartBtn.addEventListener("click", openCart);
  cartClose.addEventListener("click", closeCart);
  backdrop.addEventListener("click", closeCart);
  quickClose.addEventListener("click", closeQuickView);
  quickView.addEventListener("click", (event) => {
    const quickInner = event.target.closest(".quick-content");
    if (!quickInner) closeQuickView();
  });
  videoToggle.addEventListener("click", toggleVideo);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeCart();
      closeQuickView();
    }
  });
}

function init() {
  renderProducts();
  renderRitualGallery();
  renderMasonryGallery();
  renderCart();
  setupEvents();
  setupVideo();
}

init();
