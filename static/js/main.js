/* ------------------------------------------------------------------ */
/*  NOIR ATELIER — Core JS                                             */
/*  Storage (cart / wishlist / auth), toast, reveal-on-scroll,         */
/*  and shared render helpers used across pages.                       */
/*                                                                     */
/*  Django note: cart & wishlist live in localStorage for now.         */
/*  Swap the Store functions with fetch() calls to your API later —    */
/*  every page only talks to this thin layer.                          */
/* ------------------------------------------------------------------ */

/* ------------------------------ utils ----------------------------- */

const faNum = (n) => Number(n).toLocaleString("fa-IR");

const qs = (key) => new URLSearchParams(location.search).get(key);

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[c]);

/* ------------------------------ store ------------------------------ */

const Store = {
  read(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem("noir_" + key)) ?? fallback;
    } catch {
      return fallback;
    }
  },
  write(key, value) {
    localStorage.setItem("noir_" + key, JSON.stringify(value));
  },

  /* ---- cart: [{id, size, color, qty}] ---- */
  getCart() {
    return this.read("cart", []);
  },
  addToCart(id, size, color, qty = 1) {
    const cart = this.getCart();
    const row = cart.find(
      (r) => r.id === id && r.size === size && r.color === color
    );
    if (row) row.qty += qty;
    else cart.push({ id, size, color, qty });
    this.write("cart", cart);
    updateBadges();
  },
  setCartQty(index, qty) {
    const cart = this.getCart();
    if (!cart[index]) return;
    if (qty <= 0) cart.splice(index, 1);
    else cart[index].qty = qty;
    this.write("cart", cart);
    updateBadges();
  },
  removeFromCart(index) {
    const cart = this.getCart();
    cart.splice(index, 1);
    this.write("cart", cart);
    updateBadges();
  },
  clearCart() {
    this.write("cart", []);
    updateBadges();
  },
  cartCount() {
    return this.getCart().reduce((sum, r) => sum + r.qty, 0);
  },
  cartTotal() {
    return this.getCart().reduce((sum, r) => {
      const p = PRODUCTS.find((p) => p.id === r.id);
      return sum + (p ? p.price * r.qty : 0);
    }, 0);
  },

  /* ---- wishlist: [productId] ---- */
  getWishlist() {
    return this.read("wishlist", []);
  },
  toggleWishlist(id) {
    let list = this.getWishlist();
    const has = list.includes(id);
    list = has ? list.filter((x) => x !== id) : [...list, id];
    this.write("wishlist", list);
    updateBadges();
    return !has; /* true = now saved */
  },
  inWishlist(id) {
    return this.getWishlist().includes(id);
  },

  /* ---- auth (mock) ---- */
  getUser() {
    return this.read("user", null);
  },
  login(name, email) {
    this.write("user", { name, email });
  },
  logout() {
    localStorage.removeItem("noir_user");
  },
};

/* ------------------------------ toast ------------------------------ */

let toastTimer;
function toast(message) {
  let el = document.getElementById("toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "toast";
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

/* ------------------------- reveal on scroll ------------------------ */

function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-revealed");
          observer.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
}

/* Re-scan after dynamic rendering */
function refreshReveal(container) {
  (container || document)
    .querySelectorAll("[data-reveal]:not(.is-revealed)")
    .forEach((el) => {
      /* Elements already in view when rendered reveal immediately */
      const rect = el.getBoundingClientRect();
      if (rect.top < innerHeight * 0.95) {
        requestAnimationFrame(() => el.classList.add("is-revealed"));
      } else {
        new IntersectionObserver(
          (entries, obs) => {
            entries.forEach((e) => {
              if (e.isIntersecting) {
                e.target.classList.add("is-revealed");
                obs.unobserve(e.target);
              }
            });
          },
          { threshold: 0.12 }
        ).observe(el);
      }
    });
}

/* --------------------------- badges -------------------------------- */

function updateBadges() {
  const cartCount = Store.cartCount();
  const wishCount = Store.getWishlist().length;
  document.querySelectorAll("[data-cart-count]").forEach((el) => {
    el.textContent = cartCount > 0 ? faNum(cartCount) : "";
    el.classList.toggle("hidden", cartCount === 0);
  });
  document.querySelectorAll("[data-wishlist-count]").forEach((el) => {
    el.textContent = wishCount > 0 ? faNum(wishCount) : "";
    el.classList.toggle("hidden", wishCount === 0);
  });
}

/* ---------------------- shared render helpers ---------------------- */

/**
 * Editorial product presentation — NOT a boxed ecommerce card.
 * Large image, index label, name, one emotional line, quiet CTA.
 */
function productEditorial(p, index = 0) {
  const num = String(index + 1).padStart(2, "0");
  return `
  <a href="product.html?slug=${p.slug}" class="group block" data-reveal data-reveal-delay="${(index % 3) + 1}">
    <div class="img-editorial aspect-[4/5]">
      <img src="${p.images[0]}" alt="${escapeHtml(p.name)}" loading="lazy" />
    </div>
    <div class="pt-6 space-y-3">
      <p class="latin text-[10px] tracking-superwide text-smoke">DROP ${num}</p>
      <h3 class="text-lg font-light">${escapeHtml(p.name)}</h3>
      <p class="text-sm text-smoke font-light leading-7 line-clamp-2">${escapeHtml(p.description)}</p>
      <div class="flex items-center justify-between pt-1">
        <span class="link-draw text-xs tracking-[0.25em] text-snow">کشف کنید</span>
        <span class="text-xs text-smoke">${formatPrice(p.price)}</span>
      </div>
    </div>
  </a>`;
}

/** Look presentation — magazine spread teaser. */
function lookEditorial(look, index = 0) {
  return `
  <a href="look.html?slug=${look.slug}" class="group block" data-reveal>
    <div class="img-editorial aspect-[3/4] md:aspect-[4/5]">
      <img src="${look.cover}" alt="${escapeHtml(look.title)}" loading="lazy" />
    </div>
    <div class="pt-6 space-y-2">
      <p class="latin text-[10px] tracking-superwide text-smoke">${escapeHtml(look.titleEn).toUpperCase()}</p>
      <h3 class="text-2xl font-light">${escapeHtml(look.title)}</h3>
      <p class="text-sm text-smoke font-light">${escapeHtml(look.mood)}</p>
    </div>
  </a>`;
}

/** Journal article teaser. */
function articleEditorial(a, index = 0) {
  return `
  <a href="article.html?slug=${a.slug}" class="group block" data-reveal data-reveal-delay="${(index % 3) + 1}">
    <div class="img-editorial aspect-[16/10]">
      <img src="${a.cover}" alt="${escapeHtml(a.title)}" loading="lazy" />
    </div>
    <div class="pt-6 space-y-3">
      <div class="flex items-center gap-4 text-[11px] text-smoke tracking-wide">
        <span>${escapeHtml(a.category)}</span>
        <span class="w-6 h-px bg-line inline-block"></span>
        <span>${escapeHtml(a.date)}</span>
      </div>
      <h3 class="text-xl font-light leading-9">${escapeHtml(a.title)}</h3>
      <p class="text-sm text-smoke font-light leading-7 line-clamp-2">${escapeHtml(a.excerpt)}</p>
      <span class="link-draw text-xs tracking-[0.25em] text-snow inline-block">خواندن</span>
    </div>
  </a>`;
}

/* ------------------------------ boot ------------------------------- */

document.addEventListener("DOMContentLoaded", () => {
  initReveal();
  updateBadges();
});
