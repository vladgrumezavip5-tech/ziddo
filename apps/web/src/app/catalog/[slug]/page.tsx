import Link from "next/link";
import { listProductsByCategory } from "@/modules/catalog/service";

export default async function CategoryPage({ params }: { params: { slug: string } }) {
  const products = await listProductsByCategory(params.slug);

  return (
    <section>
      <h1 className="mb-6 text-3xl font-bold capitalize">{params.slug}</h1>
      {products.length === 0 ? (
        <div className="rounded-xl border border-dashed p-12 text-center text-slate-500">No products in this category yet.</div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article key={product.id} className="rounded-xl bg-white p-4 shadow-sm">
              <h2 className="text-lg font-semibold">{product.name}</h2>
              <p className="line-clamp-2 text-sm text-slate-600">{product.description}</p>
              <p className="mt-2 text-sm text-slate-500">Supplier: {product.supplier.tradeName}</p>
              <p className="mt-3 font-semibold">From €{Number(product.variants[0]?.b2cPrice ?? 0).toFixed(2)}</p>
              <Link href={`/product/${product.slug}`} className="mt-4 inline-flex rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white">View product</Link>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
