import { Key, Lang } from "@/lib/i18n";
import { Invoice, money, status, totals, tx } from "@/lib/invoice";
export type Ctx = { lang: Lang; t: (k: Key) => string };
const tone = { draft:"bg-slate-100 text-slate-700", sent:"bg-blue-100 text-blue-800", partial:"bg-amber-100 text-amber-800", paid:"bg-emerald-100 text-emerald-800", overdue:"bg-red-100 text-red-800" };
export const Badge = ({ v, t }: { v: Invoice; t: Ctx["t"] }) => <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${tone[status(v)]}`}>{t(status(v))}</span>;
export const Field = ({ label, ...p }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) => <label className="block text-sm"><span className="mb-1 block text-slate-600">{label}</span><input {...p} /></label>;
export const Row = ({ label, value, strong }: { label: string; value: string; strong?: boolean }) => <div className={`flex justify-between gap-4 py-1 ${strong ? "border-t font-bold" : ""}`}><span>{label}</span><bdi>{value}</bdi></div>;
export function List({ list, open, lang, t }: Ctx & { list: Invoice[]; open: (n: string) => void }) {
  if (!list.length) return <p className="card text-slate-500">{t("empty")}</p>;
  return <ul className="card divide-y !py-1">{list.map(v => <li key={v.number}><button onClick={() => open(v.number)} className="flex w-full items-center justify-between gap-3 py-3 text-start">
    <span className="min-w-0"><b className="block truncate">{tx(v.client, lang)}</b><bdi className="text-sm text-slate-500">{v.number}</bdi></span>
    <span className="flex flex-col items-end gap-1"><bdi className="font-semibold">{money(totals(v).total, v.currency, lang)}</bdi><Badge v={v} t={t} /></span></button></li>)}</ul>;
}
