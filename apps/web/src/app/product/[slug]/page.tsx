import { notFound } from "next/navigation";
import { getProductBySlug } from "@/modules/catalog/service";

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const product = await getProductBySlug(params.slug);
  if (!product) return notFound();

  return (
    <section className="grid gap-8 rounded-2xl bg-white p-8 shadow-sm lg:grid-cols-2">
      <div className="rounded-xl bg-slate-100 p-6 text-slate-500">Product image placeholder</div>
      <div>
        <h1 className="text-3xl font-bold">{product.name}</h1>
        <p className="mt-2 text-slate-600">{product.description}</p>
        <div className="mt-6 space-y-3">
          {product.variants.map((variant) => (
            <div key={variant.id} className="flex items-center justify-between rounded-lg border p-3">
              <span>{variant.title}</span>
              <span className="font-semibold">€{Number(variant.b2cPrice).toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
