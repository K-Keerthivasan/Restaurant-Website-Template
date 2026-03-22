import { PublicLayout } from "@/components/restaurant/public-layout";
import { ReservationForm } from "@/components/restaurant/reservation-form";
import { SectionHeading } from "@/components/restaurant/section-heading";
import { restaurantInfo } from "@/lib/mock-data";

export default function ReservationsPage() {
  return (
    <PublicLayout>
      <section className="page-shell section-pad">
        <SectionHeading
          eyebrow="Reservations"
          title="Set the evening with a smoother booking flow."
          description="This sample page pairs a premium guest-facing form with clear hospitality notes and an instant mock confirmation state."
          align="center"
        />
        <div className="mt-12">
          <ReservationForm />
        </div>
        <div className="mt-8 text-center text-sm text-muted-foreground">
          Need help? Contact {restaurantInfo.phone} or {restaurantInfo.email}.
        </div>
      </section>
    </PublicLayout>
  );
}

