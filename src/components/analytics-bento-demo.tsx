"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { AnalyticsBento } from "@/components/ui/analytics-bento";

/* Geist is only used by the credit badge; Vazirmatn is bundled via index.css */
function useFonts() {
  React.useEffect(() => {
    const id = "geist-fonts";
    if (document.getElementById(id)) return;
    const l = document.createElement("link");
    l.id = id;
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Geist:wght@500&display=swap";
    document.head.appendChild(l);
  }, []);
}

/* Light/dark toggle: switches the shadcn `.dark` class on <html> */
function ThemeToggle() {
  const [dark, setDark] = React.useState(() => {
    const saved = window.localStorage.getItem("theme");
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
    window.localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);
  const label = dark ? "تغییر به پوسته روشن" : "تغییر به پوسته تیره";
  return (
    <button
      type="button"
      onClick={() => setDark((v) => !v)}
      aria-label={label}
      aria-pressed={dark}
      title={label}
      className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-card text-card-foreground shadow-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {dark ? <Sun className="size-4" aria-hidden="true" /> : <Moon className="size-4" aria-hidden="true" />}
    </button>
  );
}

const bell = (x: number, m: number, s: number) => Math.exp(-(((x - m) / s) ** 2) / 2);
const hours = Array.from({ length: 25 }, (_, h) => h);
const desktop = [0, 1, 2].map((w) => hours.map((h) => Math.round(2400 * (1 - w * 0.16) * (bell(h, 13 - w * 0.6, 3.4) * 0.92 + bell(h, 20, 2.2) * 0.18))));
const mobile = [0, 1, 2].map((w) => hours.map((h) => Math.round(2600 * (1 - w * 0.18) * (bell(h, 20.5 - w * 0.4, 3) * 0.95 + bell(h, 8, 1.8) * 0.2))));

const revenue = [7420, 7510, 7460, 7380, 7490, 7640, 7720, 7680, 7590, 7560, 7630, 7780, 7900, 7960, 7910, 7850, 7880, 8010, 8140, 8230, 8190, 8120, 8260, 8430, 8560, 8620, 8700, 8890, 9020, 9134];
const faDate = (dayOffset: number) =>
  new Date(2026, 8, 22 + dayOffset).toLocaleDateString("fa-IR", { month: "short", day: "numeric" });
const vazir = "'Vazirmatn Variable', Vazirmatn, ui-sans-serif, system-ui, sans-serif";

export default function AnalyticsBentoDemo() {
  useFonts();
  return (
    <div
      className="min-h-screen w-full bg-background px-4 py-8 sm:px-6 sm:py-10"
      style={{
        backgroundImage: "radial-gradient(circle, color-mix(in oklab, var(--color-foreground) 7%, transparent) 0 1px, transparent 1.4px)",
        backgroundSize: "20px 13px",
        backgroundPosition: "-6px -1px",
      }}
    >
      <div className="mx-auto mb-4 flex max-w-[1240px] justify-end">
        <ThemeToggle />
      </div>
      <AnalyticsBento
        className="mx-auto max-w-[1240px]"
        dir="rtl"
        locale="fa-IR"
        currency="هزار تومان"
        currencyPosition="suffix"
        fontFamily={vazir}
        monoFamily={vazir}
        labels={{ revenue: "درآمد", share: "سهم", sales: "فروش", salesByMonth: "فروش بر اساس ماه", year: "سال" }}
        revenue={{
          label: "درآمد",
          value: 9134,
          delta: "۲٫۵٪",
          note: <>میانگین سفارش <span className="text-foreground/80">۱۸۵ هزار تومان</span></>,
          caption: "۳۰ روز گذشته",
          series: revenue.map((value, i) => ({ value, label: faDate(i) })),
        }}
        sessions={{
          label: "بازدیدها",
          value: 48210,
          delta: "۱۲٫۴٪",
          note: "به تفکیک ساعت، ۳ هفته گذشته",
          desktop,
          mobile,
          labels: { desktop: "دسکتاپ", mobile: "موبایل", prior: "هفته‌های قبل", current: "این هفته" },
        }}
        categories={{
          title: "فروش بر اساس دسته‌بندی",
          groups: [
            { id: "product", name: "محصول", color: "#7CFF5B", ink: "dark" },
            { id: "eng", name: "مهندسی", color: "#8B3DFF", ink: "light" },
            { id: "growth", name: "رشد", color: "#FFB800", ink: "dark" },
            { id: "brand", name: "برند", color: "#FF5A1F", ink: "dark" },
            { id: "ops", name: "عملیات", color: "color-mix(in oklab, var(--color-muted-foreground) 45%, var(--color-muted))" },
          ],
          periods: [
            { label: "هفتگی", total: 2197, delta: "۱۹٫۶٪", compare: "نسبت به ۱٬۳۴۰ هفته گذشته" },
            { label: "ماهانه", total: 8903, delta: "۱٫۹٪", compare: "نسبت به ۵٬۴۴۱ ماه گذشته" },
            { label: "سالانه", total: 98134, delta: "۲۲٪", compare: "نسبت به ۷۶٬۳۳۰ سال گذشته" },
          ],
          items: [
            { name: "طراحی", group: "product", values: [509, 2140, 25600] },
            { name: "پژوهش", group: "product", values: [353, 1460, 17800] },
            { name: "فرانت‌اند", group: "eng", values: [412, 1880, 22900] },
            { name: "دواپس", group: "eng", values: [551, 2010, 24100] },
            { name: "تست", group: "eng", values: [532, 1720, 19400] },
            { name: "بک‌اند", group: "eng", values: [498, 2230, 26800] },
            { name: "سوشال مدیا", group: "growth", values: [445, 1590, 18100] },
            { name: "سئو", group: "growth", values: [290, 1310, 16900] },
            { name: "محتوا", group: "brand", values: [331, 1240, 13400] },
            { name: "پشتیبانی", group: "ops", values: [380, 1120, 12300] },
            { name: "حقوقی", group: "ops", values: [118, 520, 6100] },
          ],
          table: {
            columns: ["شهر", "هفتگی", "ماهانه", "سالانه"],
            rows: [
              { label: "نیویورک", values: ["۲۰٬۰۳۰", "۵۰٬۳۳۱", "۲۷۰٬۱۲۰"] },
              { label: "لندن", values: ["۱۸٬۷۸۲", "۴۰٬۷۹۵", "۲۱۰٬۶۵۰"] },
              { label: "توکیو", values: ["۱۴٬۲۲۱", "۳۰٬۱۲۳", "۲۰۰٬۰۸۰"] },
            ],
          },
        }}
        seasonality={{
          title: "روند فصلی",
          axis: ["فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور", "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند"],
          years: [
            {
              label: "۱۴۰۵",
              values: [16120, 20540, 24440, 18460, 28080, 21580, 17160, 25740, 30160, 22880, 32240, 23660],
              stats: [
                { label: "میانگین ماهانه", value: 8097, delta: "۱۹٫۶٪", note: "۴۴٬۲۱۴ سفارش" },
                { label: "مجموع سال", value: 312134, delta: "۲٫۵٪", note: "۳۰۱٬۰۰۲ سفارش" },
              ],
              rows: [{ label: "نیویورک", value: "۲۰۱٬۱۹۲" }, { label: "لندن", value: "۱۹۲٬۰۵۴" }, { label: "توکیو", value: "۱۶۱٬۳۰۰" }],
            },
            {
              label: "۱۴۰۴",
              values: [13260, 16640, 18720, 22360, 20020, 15860, 14560, 19240, 23920, 26260, 23140, 19760],
              stats: [
                { label: "میانگین ماهانه", value: 6772, delta: "۸٫۱٪", note: "۳۸٬۹۲۰ سفارش" },
                { label: "مجموع سال", value: 304521, delta: "۴٫۴٪", note: "۲۸۷٬۴۱۰ سفارش" },
              ],
              rows: [{ label: "نیویورک", value: "۱۸۸٬۳۴۰" }, { label: "لندن", value: "۱۷۱٬۲۱۵" }, { label: "توکیو", value: "۱۵۰٬۸۷۰" }],
            },
          ],
        }}
      />
    </div>
  );
}
