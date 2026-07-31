/* ------------------------------------------------------------------ */
/*  NOIR ATELIER — Shared Components (Header / Footer)                 */
/*                                                                     */
/*  Pages include:  <div id="site-header"></div>                       */
/*                  <div id="site-footer"></div>                       */
/*  and this script fills them in — the JS equivalent of Django's      */
/*  {% include "partials/header.html" %}. When you move to Django,     */
/*  copy each template string into a partial and delete this file.     */
/* ------------------------------------------------------------------ */

const NAV_LINKS = [
  { href: "index.html", label: "خانه" },
  { href: "shop.html", label: "فروشگاه" },
  { href: "lookbook.html", label: "لوک‌بوک" },
  { href: "journal.html", label: "ژورنال" },
  { href: "lab.html", label: "آزمایشگاه" },
  { href: "about.html", label: "درباره" },
  { href: "contact.html", label: "تماس" },
];

function headerTemplate() {
  const page = location.pathname.split("/").pop() || "index.html";
  const links = NAV_LINKS.map((l) => {
    const active = page === l.href;
    return `<a href="${l.href}"
      class="text-[13px] tracking-wide transition-colors duration-500 ${
        active ? "text-snow" : "text-smoke hover:text-snow"
      }">${l.label}</a>`;
  }).join("");

  const mobileLinks = NAV_LINKS.map(
    (l, i) => `<a href="${l.href}"
      class="block text-3xl font-light py-3 text-snow/90 hover:text-snow transition-colors"
      style="transition-delay:${i * 40}ms">${l.label}</a>`
  ).join("");

  return `
  <header class="fixed top-0 inset-x-0 z-50 border-b border-line/60 bg-noir/80 backdrop-blur-md">
    <div class="mx-auto max-w-[1600px] px-6 lg:px-12">
      <div class="flex items-center justify-between h-20">

        <!-- burger (mobile) -->
        <button id="nav-toggle" aria-label="منو" class="lg:hidden w-8 h-8 flex flex-col items-center justify-center gap-1.5">
          <span class="block w-6 h-px bg-snow transition-transform duration-500" id="nav-bar-1"></span>
          <span class="block w-6 h-px bg-snow transition-opacity duration-500" id="nav-bar-2"></span>
        </button>

        <!-- nav (desktop) -->
        <nav class="hidden lg:flex items-center gap-10">${links}</nav>

        <!-- wordmark -->
        <a href="index.html" class="absolute right-1/2 translate-x-1/2 text-center select-none">
          <span class="latin block text-xl tracking-[0.45em] font-medium">NOIR</span>
          <span class="block text-[9px] tracking-[0.6em] text-smoke mt-0.5">آتلیه</span>
        </a>

        <!-- actions -->
        <div class="flex items-center gap-5 lg:gap-7">
          <a href="search.html" aria-label="جستجو" class="text-smoke hover:text-snow transition-colors duration-500">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          </a>
          <a href="wishlist.html" aria-label="علاقه‌مندی‌ها" class="relative text-smoke hover:text-snow transition-colors duration-500 hidden sm:block">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M12 21C7 16.5 3 13.2 3 9.1 3 6.3 5.2 4 8 4c1.6 0 3.1.8 4 2 .9-1.2 2.4-2 4-2 2.8 0 5 2.3 5 5.1 0 4.1-4 7.4-9 11.9Z"/></svg>
            <span data-wishlist-count class="absolute -top-2 -left-2 text-[9px] text-noir bg-snow rounded-full min-w-[15px] h-[15px] hidden items-center justify-center flex px-0.5"></span>
          </a>
          <a href="profile.html" aria-label="حساب کاربری" class="text-smoke hover:text-snow transition-colors duration-500 hidden sm:block">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg>
          </a>
          <a href="cart.html" aria-label="سبد خرید" class="relative text-smoke hover:text-snow transition-colors duration-500">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M5 8h14l-1.2 12H6.2L5 8Z"/><path d="M8.5 8V6.5a3.5 3.5 0 0 1 7 0V8"/></svg>
            <span data-cart-count class="absolute -top-2 -left-2 text-[9px] text-noir bg-snow rounded-full min-w-[15px] h-[15px] hidden items-center justify-center flex px-0.5"></span>
          </a>
        </div>
      </div>
    </div>

    <!-- mobile menu -->
    <div id="mobile-menu" class="lg:hidden fixed inset-0 top-20 bg-noir z-40 opacity-0 pointer-events-none transition-opacity duration-500">
      <nav class="px-8 pt-12 bg-noir/80 backdrop-blur-md">${mobileLinks}
        <div class="mt-10 pt-8 border-t border-line flex gap-8 text-sm text-smoke">
          <a href="wishlist.html" class="hover:text-snow transition-colors">علاقه‌مندی‌ها</a>
          <a href="profile.html" class="hover:text-snow transition-colors">حساب کاربری</a>
        </div>
      </nav>
    </div>
  </header>
  <!-- spacer under fixed header -->
  <div class="h-20"></div>`;
}

function footerTemplate() {
  return `
  <footer class="border-t border-line mt-32">
    <!-- Newsletter -->
    <div class="mx-auto max-w-[1600px] px-6 lg:px-12 py-20 lg:py-28">
      <div class="grid lg:grid-cols-2 gap-12 items-end">
        <div class="space-y-5">
          <p class="latin text-[10px] tracking-superwide text-smoke">NEWSLETTER</p>
          <h2 class="text-3xl lg:text-4xl font-extralight leading-snug">اولین نفری باشید که<br />مجموعه‌ی بعدی را می‌بیند.</h2>
        </div>
        <form data-newsletter class="flex items-end gap-4">
          <input type="email" required placeholder="ایمیل شما" class="field flex-1" />
          <button type="submit" class="btn-ghost !px-8 !py-3 shrink-0">عضویت</button>
        </form>
      </div>
    </div>

    <!-- Links -->
    <div class="border-t border-line">
      <div class="mx-auto max-w-[1600px] px-6 lg:px-12 py-16 grid grid-cols-2 md:grid-cols-4 gap-10 text-sm">
        <div class="col-span-2 md:col-span-1 space-y-4">
          <p class="latin text-lg tracking-[0.45em]">NOIR</p>
          <p class="text-smoke font-light leading-7 max-w-xs">خانه‌ی مدی برای کسانی که آهسته حرف می‌زنند و بلند شنیده می‌شوند.</p>
        </div>
        <div class="space-y-4">
          <p class="text-[11px] tracking-[0.3em] text-smoke">فروشگاه</p>
          <div class="flex flex-col gap-3 font-light">
            <a href="shop.html" class="text-smoke hover:text-snow transition-colors duration-500">همه‌ی محصولات</a>
            <a href="lookbook.html" class="text-smoke hover:text-snow transition-colors duration-500">لوک‌بوک</a>
            <a href="lab.html" class="text-smoke hover:text-snow transition-colors duration-500">آزمایشگاه</a>
          </div>
        </div>
        <div class="space-y-4">
          <p class="text-[11px] tracking-[0.3em] text-smoke">برند</p>
          <div class="flex flex-col gap-3 font-light">
            <a href="about.html" class="text-smoke hover:text-snow transition-colors duration-500">درباره‌ی ما</a>
            <a href="journal.html" class="text-smoke hover:text-snow transition-colors duration-500">ژورنال</a>
            <a href="contact.html" class="text-smoke hover:text-snow transition-colors duration-500">تماس</a>
          </div>
        </div>
        <div class="space-y-4">
          <p class="text-[11px] tracking-[0.3em] text-smoke">حساب</p>
          <div class="flex flex-col gap-3 font-light">
            <a href="profile.html" class="text-smoke hover:text-snow transition-colors duration-500">حساب کاربری</a>
            <a href="cart.html" class="text-smoke hover:text-snow transition-colors duration-500">سبد خرید</a>
            <a href="wishlist.html" class="text-smoke hover:text-snow transition-colors duration-500">علاقه‌مندی‌ها</a>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom bar -->
    <div class="border-t border-line">
      <div class="mx-auto max-w-[1600px] px-6 lg:px-12 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] text-smoke">
        <p>© ۱۴۰۵ نوآر آتلیه — همه‌ی حقوق محفوظ است.</p>
        <p class="latin tracking-[0.3em]">NOIR ATELIER — TEHRAN · PARIS · TOKYO</p>
      </div>
    </div>
  </footer>`;
}

/* ------------------------------ mount ------------------------------ */

document.addEventListener("DOMContentLoaded", () => {
  const headerHost = document.getElementById("site-header");
  const footerHost = document.getElementById("site-footer");
  if (headerHost) headerHost.innerHTML = headerTemplate();
  if (footerHost) footerHost.innerHTML = footerTemplate();

  /* mobile menu */
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("mobile-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      const open = menu.classList.toggle("opacity-100");
      menu.classList.toggle("pointer-events-auto", open);
      menu.classList.toggle("opacity-0", !open);
      document.getElementById("nav-bar-1").style.transform = open
        ? "rotate(45deg) translateY(3px)"
        : "";
      document.getElementById("nav-bar-2").style.opacity = open ? "0" : "1";
      document.body.style.overflow = open ? "hidden" : "";
    });
  }

  /* newsletter */
  document.querySelectorAll("[data-newsletter]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      form.reset();
      toast("به دنیای نوآر خوش آمدید.");
    });
  });

  updateBadges();
});
