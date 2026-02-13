export default function AdminDashboardPage() {
  return (
    <section className="grid gap-4">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-3">
        {[
          ["KYC Queue", "5 suppliers waiting approval"],
          ["Disputes", "3 disputes in review"],
          ["Commission", "Global rate 10%"]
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
