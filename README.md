# داشبورد تحلیل فروش — Analytics Bento

داشبورد تحلیل فروش با React، TypeScript، Tailwind CSS و ساختار shadcn/ui. رابط کاربری کاملاً فارسی و راست‌چین است و از پوسته روشن و تیره پشتیبانی می‌کند.

بر پایه کامپوننت [Analytics Bento](https://21st.dev/@romanvasnev/components/analytics-bento) از romanvasnev، با قابلیت بومی‌سازی (RTL، زبان، قالب ارز و برچسب‌ها).

## اجرا

```bash
npm install
npm run dev
```

## ساختار پروژه

- `src/components/ui/analytics-bento.tsx` — کامپوننت اصلی داشبورد: کارت درآمد، فروش ماهانه، سهم فروش، نقشه درختی دسته‌بندی و نمودار رادار ماه‌ها
- `src/components/analytics-bento-demo.tsx` — دموی فارسی، داده‌های نمونه و کلید تغییر پوسته
- `src/index.css` — پیکربندی Tailwind، توکن‌های shadcn و فونت وزیرمتن
- `index.html` — صفحه اصلی با `lang="fa"` و `dir="rtl"`

## ویژگی‌ها

- چیدمان راست‌چین با آینه‌شدن نمودارها و راهنماها
- قالب ارقام، درصد، ساعت و ماه‌های شمسی با `Intl` و زبان `fa-IR`
- داده‌های دو سال ۱۴۰۵ و ۱۴۰۴ و بازه‌های هفتگی، ماهانه و سالانه
- پوسته روشن و تیره با ذخیره انتخاب کاربر
- پراپ‌های `dir`، `locale`، `currencyPosition` و `labels` برای بومی‌سازی کامپوننت

## اسکریپت‌ها

```bash
npm run dev      # سرور توسعه
npm run build    # بررسی نوع‌ها و ساخت خروجی
npm run preview  # نمایش خروجی ساخته‌شده
npm run lint     # بررسی کد با Oxlint
```
