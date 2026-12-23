"use client";
import { useEffect, useState } from "react";
import Detail from "@/components/Detail";
import InvoiceForm from "@/components/InvoiceForm";
import { List } from "@/components/ui";
import { Lang, translate } from "@/lib/i18n";
import { money, samples, status, totals, tx } from "@/lib/invoice";
const nav = ["dashboard","invoices","clients","payments","settings"] as const;
type View = typeof nav[number] | "create" | "detail";
export default function App() {
  const [lang, setLang] = useState<Lang>("en"), [view, setView] = useState<View>("dashboard");
  const [list, setList] = useState(samples), [sel, setSel] = useState(""), [filter, setFilter] = useState("all");
  const t = translate(lang);
  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr"; }, [lang]);
  const open = (n: string) => { setSel(n); setView("detail"); };
  const current = list.find(v => v.number === sel);
  const sent = list.filter(v => !v.draft);
  const sum = (k: "total"|"paid"|"remaining") => [...new Set(sent.map(v => v.currency))].map(c => money(sent.filter(v => v.currency === c).reduce((s, v) => s + totals(v)[k], 0), c, lang)).join(" | ");
  const stats = <div className="grid gap-3 sm:grid-cols-3">{([["total","total"],["paid","paid"],["outstanding","remaining"]] as const).map(([label, k]) => <div key={k} className="card"><p className="text-slate-500">{t(label)}</p><bdi className="text-2xl font-bold">{sum(k)}</bdi></div>)}</div>;
  const clients = [...new Set(list.map(v => tx(v.client, lang)))];
  return <div className="min-h-screen md:flex">
    <nav className="fixed inset-x-0 bottom-0 z-10 flex justify-around border-t bg-white p-2 text-xs md:static md:w-56 md:flex-col md:justify-start md:gap-1 md:border-e md:border-t-0 md:p-4 md:text-base print:hidden">
      <b className="mb-4 hidden text-xl text-[#27317a] md:block" dir="ltr">InvoiceCraft</b>
      {nav.map(n => <button key={n} aria-current={view === n ? "page" : undefined} onClick={() => setView(n)} className={`rounded-lg px-2 py-2 text-start md:px-3 ${view === n ? "bg-indigo-50 font-bold text-[#27317a]" : ""}`}>{t(n)}</button>)}</nav>
    <main className="mx-auto w-full max-w-4xl space-y-4 p-4 pb-24 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 print:hidden"><div><b dir="ltr" className="block md:hidden">InvoiceCraft</b><small className="text-slate-500">Create. Send. Get Paid.</small></div>
        <div className="flex gap-2"><button className="btn2" onClick={() => setLang(lang === "en" ? "ar" : "en")}>{lang === "en" ? "العربية" : "English"}</button><button className="btn" onClick={() => setView("create")}>{t("create")}</button></div></div>
      <p className="text-xs text-slate-500 print:hidden">{t("demo")}</p>
      {view === "dashboard" && <>{stats}<h2 className="font-bold">{t("recent")}</h2><List list={list.slice(0, 4)} open={open} lang={lang} t={t} /></>}
      {view === "invoices" && <><select aria-label={t("invoices")} value={filter} onChange={e => setFilter(e.target.value)}>{(["all","draft","sent","partial","paid","overdue"] as const).map(f => <option key={f} value={f}>{t(f)}</option>)}</select><List list={list.filter(v => filter === "all" || status(v) === filter)} open={open} lang={lang} t={t} /></>}
      {view === "payments" && <>{stats}<List list={sent} open={open} lang={lang} t={t} /></>}
      {view === "clients" && (clients.length ? clients.map(c => <section key={c} className="space-y-2"><h2 className="font-bold">{c}</h2><List list={list.filter(v => tx(v.client, lang) === c)} open={open} lang={lang} t={t} /></section>) : <p>{t("empty")}</p>)}
      {view === "settings" && <section className="card"><h1 className="mb-3 font-bold">{t("settings")}</h1><select aria-label={t("settings")} value={lang} onChange={e => setLang(e.target.value as Lang)}><option value="en">English</option><option value="ar">العربية</option></select></section>}
      {view === "create" && <InvoiceForm lang={lang} t={t} used={list.map(v => v.number)} onSave={v => { setList([v, ...list]); open(v.number); }} />}
      {view === "detail" && current && <><button className="btn2 print:hidden" onClick={() => setView("invoices")}>{t("back")}</button><Detail key={sel} v={current} lang={lang} t={t} update={n => setList(list.map(v => v.number === n.number ? n : v))} /></>}
    </main></div>;
}
