import Link from "next/link";
import { siteNavigation } from "@/lib/mock-data";
import { ThemeToggle } from "@/components/restaurant/theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-[var(--k2-demo-top-offset,0px)] z-40 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="page-shell flex min-h-20 items-center justify-between gap-6">
        <Link href="/" className="flex flex-col">
          <span className="font-heading text-3xl font-semibold tracking-wide">
            Casa Lucia
          </span>
          <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            K2 Digital Media Template
          </span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {siteNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}

