"use client";
import { useState } from "react";
import { Invoice, lineCents, money, today, totals, tx } from "@/lib/invoice";
import { Badge, Ctx, Field, Row } from "./ui";
export default function Detail({ v, lang, t, update }: Ctx & { v: Invoice; update: (v: Invoice) => void }) {
  const [amount, setAmount] = useState(""), [date, setDate] = useState(today()), [msg, setMsg] = useState("");
  const s = totals(v), m = (c: number) => money(c, v.currency, lang);
  function pay() {
    const c = Math.round(Number(amount) * 100);
    if (!date || !(c > 0 && c <= s.remaining)) return setMsg(t("ePay"));
    update({ ...v, payments: [...v.payments, { amount: c, date }] }); setAmount(""); setMsg("");
  }
  return <div className="space-y-4">
    <div className="flex flex-wrap gap-2 print:hidden"><button className="btn" onClick={() => window.print()}>{t("print")}</button><button className="btn2" onClick={() => setMsg(t("pdfSoon"))}>{t("pdf")}</button>
      {v.draft && <button className="btn2" onClick={() => update({ ...v, draft: false })}>{t("markSent")}</button>}</div>
    {msg && <p role="status" className="text-amber-800 print:hidden">{msg}</p>}
    <article className="card space-y-5 border-t-8 !border-t-[#27317a]">
      <header className="flex flex-wrap justify-between gap-3"><div><h1 className="text-2xl font-bold">{tx(v.business, lang)}</h1><bdi>{v.email}</bdi></div>
        <div className="space-y-1 text-end"><bdi className="block text-xl font-bold">{v.number}</bdi><Badge v={v} t={t} /></div></header>
      <div className="flex flex-wrap justify-between gap-3"><div><p className="text-slate-500">{t("billTo")}</p><b className="block">{tx(v.client, lang)}</b><bdi>{v.clientEmail}</bdi></div>
        <div><Row label={t("issue")} value={v.issue} /><Row label={t("due")} value={v.due} /></div></div>
      <ul className="divide-y border-y">{v.items.map((i, k) => <li key={k} className="flex justify-between gap-3 py-3"><div><b className="block">{tx(i.desc, lang)}</b><bdi className="text-sm text-slate-500">{i.qty} × {m(Math.round(i.price * 100))}</bdi></div><bdi>{m(lineCents(i))}</bdi></li>)}</ul>
      <div className="ms-auto max-w-sm"><Row label={t("subtotal")} value={m(s.subtotal)} /><Row label={`${t("discount")} (${v.discount})`} value={m(-s.discount)} /><Row label={`${t("tax")} (${v.tax})`} value={m(s.tax)} /><Row label={t("grand")} value={m(s.total)} strong />
        {v.deposit > 0 && <Row label={t("depositDue")} value={m(s.deposit)} />}<Row label={t("amountPaid")} value={m(s.paid)} /><Row label={t("remaining")} value={m(s.remaining)} strong /></div>
    </article>
    <section className="card space-y-3 print:hidden"><h2 className="font-bold">{t("history")}</h2>
      {v.payments.length ? v.payments.map((p, i) => <Row key={i} label={p.date} value={m(p.amount)} />) : <p className="text-slate-500">{t("noPay")}</p>}
      {!v.draft && s.remaining > 0 && <div className="grid items-end gap-3 sm:grid-cols-3"><Field label={t("amount")} type="number" min="0" step="0.01" value={amount} onChange={e => setAmount(e.target.value)} /><Field label={t("date")} type="date" value={date} onChange={e => setDate(e.target.value)} /><button className="btn" onClick={pay}>{t("record")}</button></div>}</section>
  </div>;
}
