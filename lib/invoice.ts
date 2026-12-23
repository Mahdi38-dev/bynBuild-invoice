import type { Lang } from "./i18n";
export type Text = string | { en: string; ar: string };
export const tx = (v: Text, l: Lang) => typeof v === "string" ? v : v[l];
export type Item = { desc: Text; qty: number; price: number };
export type Payment = { amount: number; date: string }; // amount in cents
export type Invoice = { number: string; business: Text; email: string; client: Text; clientEmail: string; issue: string; due: string; currency: string; items: Item[]; discount: number; tax: number; deposit: number; draft: boolean; payments: Payment[] };
export const lineCents = (i: Item) => Math.round(i.qty * Math.round(i.price * 100));
export function totals(v: Invoice) {
  const subtotal = v.items.reduce((s, i) => s + lineCents(i), 0);
  const discount = Math.round(subtotal * v.discount / 100);
  const tax = Math.round((subtotal - discount) * v.tax / 100);
  const total = subtotal - discount + tax;
  const paid = v.payments.reduce((s, p) => s + p.amount, 0);
  return { subtotal, discount, tax, total, paid, remaining: total - paid, deposit: Math.round(total * v.deposit / 100) };
}
export const today = () => new Date().toLocaleDateString("en-CA");
export function status(v: Invoice) {
  const t = totals(v);
  if (v.draft) return "draft";
  if (t.remaining <= 0) return "paid";
  if (v.due < today()) return "overdue";
  return t.paid > 0 ? "partial" : "sent";
}
export const money = (cents: number, cur: string, l: Lang) => new Intl.NumberFormat(l === "ar" ? "ar-u-nu-latn" : "en-US", { style: "currency", currency: cur }).format(cents / 100);
const make = (n: number, client: [string,string], work: [string,string], price: number, due: string, paid: number, draft = false): Invoice => ({
  number: `INV-10${n}`, business: { en: "Lina Studio", ar: "استوديو لينا" }, email: "hello@linastudio.example",
  client: { en: client[0], ar: client[1] }, clientEmail: "accounts@client.example", issue: "2026-12-01", due, currency: "USD",
  items: [{ desc: { en: work[0], ar: work[1] }, qty: 1, price }], discount: 0, tax: 0, deposit: 50, draft,
  payments: paid ? [{ amount: paid * 100, date: "2026-12-05" }] : [] });
export const samples: Invoice[] = [
  make(5, ["Nile Coffee","قهوة النيل"], ["Brand identity design","تصميم الهوية البصرية"], 1200, "2027-01-10", 600),
  make(4, ["Sahab Tech","سحاب التقنية"], ["Website UI design","تصميم واجهة الموقع"], 1800, "2027-01-05", 0),
  make(3, ["Dar Media","دار ميديا"], ["Promo video editing","مونتاج فيديو ترويجي"], 450, "2026-12-15", 0),
  make(2, ["Olive Market","سوق الزيتون"], ["Social media pack","حزمة منشورات التواصل"], 300, "2026-12-20", 300),
  make(1, ["Atlas Travel","أطلس للسفر"], ["Brochure design","تصميم كتيّب"], 250, "2027-01-15", 0, true),
];
