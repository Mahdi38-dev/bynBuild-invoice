"use client";
import { useState } from "react";
import { Invoice, Item, lineCents, money, today, totals, tx } from "@/lib/invoice";
import { Ctx, Field, Row } from "./ui";
export default function InvoiceForm({ lang, t, used, onSave }: Ctx & { used: string[]; onSave: (v: Invoice) => void }) {
  const next = `INV-${1001 + used.length}`;
  const [v, set] = useState<Invoice>({ number: next, business: "", email: "", client: "", clientEmail: "", issue: today(), due: today(), currency: "USD", items: [{ desc: "", qty: 1, price: 0 }], discount: 0, tax: 0, deposit: 0, draft: false, payments: [] });
  const [err, setErr] = useState("");
  const up = (p: Partial<Invoice>) => set({ ...v, ...p });
  const item = (i: number, p: Partial<Item>) => up({ items: v.items.map((x, j) => j === i ? { ...x, ...p } : x) });
  const sum = totals(v), m = (c: number) => money(c, v.currency, lang);
  function save(draft: boolean) {
    const bad = (s: string) => s !== "" && !/^\S+@\S+\.\S+$/.test(s);
    const e = !tx(v.business, lang).trim() || !tx(v.client, lang).trim() || !v.number.trim() ? "eReq"
      : used.includes(v.number.trim()) ? "eNum" : !v.issue || !v.due || v.due < v.issue ? "eDate"
      : bad(v.email) || bad(v.clientEmail) ? "eEmail"
      : v.items.some(i => !tx(i.desc, lang).trim() || !(i.qty > 0) || !(i.price >= 0)) ? "eItem"
      : [v.discount, v.tax, v.deposit].some(n => !(n >= 0 && n <= 100)) ? "ePct" : null;
    if (e) return setErr(t(e));
    onSave({ ...v, number: v.number.trim(), draft });
  }
  const text = (k: "business"|"email"|"client"|"clientEmail"|"number"|"issue"|"due", label: Parameters<Ctx["t"]>[0], type = "text") =>
    <Field label={t(label)} type={type} value={tx(v[k], lang)} onChange={e => up({ [k]: e.target.value })} />;
  const num = (value: number, label: string, on: (n: number) => void) => <Field label={label} type="number" min="0" step="any" value={value} onChange={e => on(Number(e.target.value))} />;
  return <div className="space-y-4">
    <h1 className="text-2xl font-bold">{t("create")}</h1>
    <section className="card grid gap-3 sm:grid-cols-2">{text("business","business")}{text("email","email","email")}{text("client","client")}{text("clientEmail","clientEmail","email")}{text("number","number")}
      <label className="text-sm"><span className="mb-1 block text-slate-600">{t("currency")}</span><select value={v.currency} onChange={e => up({ currency: e.target.value })}>{["USD","EUR","GBP","SAR","AED","EGP","SDG"].map(c => <option key={c}>{c}</option>)}</select></label>
      {text("issue","issue","date")}{text("due","due","date")}</section>
    <section className="card space-y-3"><h2 className="font-bold">{t("items")}</h2>
      {v.items.map((it, i) => <div key={i} className="grid grid-cols-2 items-end gap-2 border-b pb-3 md:grid-cols-[3fr_1fr_1fr_auto]">
        <div className="col-span-2 md:col-span-1"><Field label={t("desc")} value={tx(it.desc, lang)} onChange={e => item(i, { desc: e.target.value })} /></div>
        {num(it.qty, t("qty"), qty => item(i, { qty }))}{num(it.price, t("price"), price => item(i, { price }))}
        <div className="col-span-2 flex justify-between gap-3 text-sm md:col-span-1 md:flex-col"><span>{t("line")}: <bdi>{m(lineCents(it))}</bdi></span>
          {v.items.length > 1 && <button className="text-red-700" onClick={() => up({ items: v.items.filter((_, j) => j !== i) })}>{t("remove")}</button>}</div></div>)}
      <button className="btn2" onClick={() => up({ items: [...v.items, { desc: "", qty: 1, price: 0 }] })}>{t("add")}</button></section>
    <section className="card grid gap-4 sm:grid-cols-2"><div className="space-y-3">{num(v.discount, t("discount"), discount => up({ discount }))}{num(v.tax, t("tax"), tax => up({ tax }))}{num(v.deposit, t("deposit"), deposit => up({ deposit }))}</div>
      <div><Row label={t("subtotal")} value={m(sum.subtotal)} /><Row label={t("discount")} value={m(-sum.discount)} /><Row label={t("tax")} value={m(sum.tax)} /><Row label={t("grand")} value={m(sum.total)} strong /><Row label={t("depositDue")} value={m(sum.deposit)} /></div></section>
    {err && <p role="alert" className="text-red-700">{err}</p>}
    <div className="flex flex-wrap gap-2"><button className="btn" onClick={() => save(false)}>{t("save")}</button><button className="btn2" onClick={() => save(true)}>{t("saveDraft")}</button></div>
  </div>;
}
