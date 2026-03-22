import Link from "next/link";
import type { ReactNode } from "react";

const adminLinks = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/menu", label: "Menu Manager" },
  { href: "/admin/reservations", label: "Reservations" },
];

export function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#f8efe2_0%,#fdf6ec_35%,#f3e3cc_100%)]">
      <header className="border-b border-border/60 bg-background/75 backdrop-blur-xl">
        <div className="page-shell flex min-h-20 items-center justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Casa Lucia
            </p>
            <h1 className="text-3xl font-semibold">Admin Console</h1>
          </div>
          <nav className="flex flex-wrap items-center gap-3">
            {adminLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-border/70 px-4 py-2 text-xs uppercase tracking-[0.18em] text-muted-foreground transition hover:border-gold hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="page-shell py-10">{children}</main>
    </div>
  );
}

