import { PublicLayout } from "@/components/restaurant/public-layout";
import { SectionHeading } from "@/components/restaurant/section-heading";
import { MenuTabs } from "@/components/restaurant/menu-tabs";

export default function MenuPage() {
  return (
    <PublicLayout>
      <section className="page-shell section-pad">
        <SectionHeading
          eyebrow="Seasonal Menu"
          title="A menu built around velvet sauces, bright citrus, and handmade comfort."
          description="Tabbed categories keep the layout practical, while the photography and typography keep it premium."
          align="center"
        />
        <div className="mt-12">
          <MenuTabs />
        </div>
      </section>
    </PublicLayout>
  );
}

