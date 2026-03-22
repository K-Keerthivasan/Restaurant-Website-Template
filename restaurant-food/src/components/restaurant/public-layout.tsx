import type { ReactNode } from "react";
import { SiteFooter } from "@/components/restaurant/site-footer";
import { SiteHeader } from "@/components/restaurant/site-header";

export function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}
