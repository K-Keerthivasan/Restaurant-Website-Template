import type { ReactNode } from "react";
import { AdminLayout as Shell } from "@/components/admin/admin-layout";

export default function Layout({ children }: { children: ReactNode }) {
  return <Shell>{children}</Shell>;
}

