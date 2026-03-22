import { GalleryGrid } from "@/components/restaurant/gallery-grid";
import { PublicLayout } from "@/components/restaurant/public-layout";
import { SectionHeading } from "@/components/restaurant/section-heading";

export default function GalleryPage() {
  return (
    <PublicLayout>
      <section className="page-shell section-pad">
        <SectionHeading
          eyebrow="Gallery"
          title="Food, candlelight, and room energy in an editorial masonry wall."
          description="The lightbox keeps browsing immersive while the staggered grid gives the photography room to breathe."
          align="center"
        />
        <div className="mt-12">
          <GalleryGrid />
        </div>
      </section>
    </PublicLayout>
  );
}

