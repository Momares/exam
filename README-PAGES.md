# آزمون‌یار استخدامی — نسخه آماده GitHub Pages

این پروژه یک وب‌اپ استاتیک HTML/CSS/JavaScript است و برای انتشار به Backend، Node.js یا مرحله Build نیاز ندارد.

## انتشار در GitHub Pages

1. یک Repository جدید در GitHub بسازید.
2. تمام محتویات این پوشه را مستقیماً در ریشه Repository بارگذاری کنید؛ فایل `index.html` باید در ریشه باشد.
3. در مسیر `Settings → Pages`، گزینه `Deploy from a branch` را انتخاب کنید.
4. Branch را روی `main` و Folder را روی `/(root)` قرار دهید و Save کنید.
5. پس از پایان Deploy، آدرس `https://USERNAME.github.io/REPOSITORY/` در دسترس خواهد بود.

## نکته ذخیره‌سازی

وضعیت و پیشرفت کاربر در مرورگر و با `localStorage` ذخیره می‌شود. این اطلاعات بین دستگاه‌ها یا مرورگرهای متفاوت به‌صورت خودکار همگام نمی‌شوند. از بخش پشتیبان‌گیری برنامه برای Export/Import فایل پشتیبان استفاده کنید.

## ساختار

- `index.html`: نقطه ورود برنامه
- `styles.css`: استایل‌ها
- `app.js`: منطق برنامه
- `data/`: داده‌ها و محتوای دروس
- `assets/`: تصاویر و فایل‌های جانبی
- `.nojekyll`: جلوگیری از پردازش Jekyll در GitHub Pages
