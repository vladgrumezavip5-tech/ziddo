import Link from "next/link";
import { dictionaries } from "@/lib/i18n";

export default function HomePage() {
  const t = dictionaries.en;
  return (
    <section className="grid gap-6 rounded-2xl bg-white p-8 shadow-sm">
      <h1 className="text-4xl font-bold">{t.hero}</h1>
      <p className="max-w-2xl text-slate-600">{t.subtitle}</p>
      <div className="flex flex-wrap gap-3">
        <Link className="rounded-lg bg-brand px-5 py-3 font-semibold text-white" href="/catalog/cement">Explore Catalog</Link>
        <Link className="rounded-lg border px-5 py-3 font-semibold" href="/api/docs">API Docs</Link>
      </div>
    </section>
  );
}
