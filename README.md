# NOIR ATELIER — نوآر آتلیه

فرانت‌اند یک خانه‌ی مد لوکس — ساخته‌شده با **HTML + Tailwind CSS + JavaScript خالص**. بدون Next.js، بدون React، بدون مرحله‌ی Build.

## اجرا

هیچ نصب یا Build لازم نیست:

```bash
# روش ۱ — باز کردن مستقیم
index.html را در مرورگر باز کنید

# روش ۲ — سرو محلی (پیشنهادی)
python -m http.server 8000
# سپس: http://localhost:8000
```

## صفحات

| فایل | صفحه |
|---|---|
| `index.html` | خانه |
| `shop.html` | فروشگاه (با فیلتر دسته و استایل) |
| `product.html?slug=...` | صفحه‌ی محصول (تجربه‌ی ادیتوریال) |
| `lookbook.html` / `look.html?slug=...` | لوک‌بوک و جزئیات لوک |
| `journal.html` / `article.html?slug=...` | ژورنال و مقاله |
| `lab.html` | آزمایشگاه نوآر (تجربه‌های AI — به زودی) |
| `about.html` / `contact.html` | درباره / تماس |
| `cart.html` / `checkout.html` | سبد خرید / تکمیل خرید |
| `wishlist.html` / `search.html` | علاقه‌مندی‌ها / جستجو |
| `login.html` / `register.html` / `profile.html` | ورود / عضویت / حساب کاربری |
| `404.html` | صفحه‌ی پیدا نشد |

## ساختار

```
├── *.html                     ← هر صفحه یک فایل
└── static/
    ├── css/custom.css         ← فونت‌ها، انیمیشن‌ها، دکمه‌ها، فرم‌ها
    └── js/
        ├── tailwind-config.js ← رنگ‌ها و فونت‌های برند (تم Tailwind)
        ├── data.js            ← داده‌های نمایشی (محصولات، لوک‌ها، مقالات)
        ├── components.js      ← هدر و فوتر مشترک
        └── main.js            ← سبد خرید، علاقه‌مندی‌ها، انیمیشن‌ها
```

## شخصی‌سازی

- **رنگ‌ها و فونت‌ها:** `static/js/tailwind-config.js`
- **محتوا (محصولات/لوک‌ها/مقالات):** `static/js/data.js`
- **هدر و فوتر:** `static/js/components.js`

## اتصال به Django (آینده)

- هر فایل HTML → یک تمپلیت Django؛ هدر/فوترِ `components.js` → پارشال‌های `{% include %}`
- ساختار داده‌های `data.js` → مدل‌های Django
- توابع `Store` در `main.js` (localStorage) → فراخوانی API
- پوشه‌ی `static/` → مستقیم در staticfiles جنگو
