import "./globals.css";
import Link from "next/link";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b bg-white">
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <Link href="/" className="text-xl font-bold text-brand">Ziddo</Link>
            <div className="flex gap-4 text-sm">
              <Link href="/catalog/cement">Catalog</Link>
              <Link href="/supplier/dashboard">Supplier</Link>
              <Link href="/admin/dashboard">Admin</Link>
            </div>
          </nav>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
