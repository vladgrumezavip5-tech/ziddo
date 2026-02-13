export default function SupplierDashboardPage() {
  return (
    <section className="grid gap-4">
      <h1 className="text-3xl font-bold">Supplier Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-3">
        {[
          ["Orders", "14 active splits"],
          ["Inventory", "2 low stock variants"],
          ["Payouts", "€18,250 pending release"]
        ].map(([title, desc]) => (
          <div key={title} className="rounded-xl bg-white p-4 shadow-sm">
            <p className="text-sm text-slate-500">{title}</p>
            <p className="mt-2 text-lg font-semibold">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
