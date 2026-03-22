import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/restaurant/fade-in";
import { PublicLayout } from "@/components/restaurant/public-layout";
import { SectionHeading } from "@/components/restaurant/section-heading";
import {
  featuredDishes,
  openingHours,
  restaurantInfo,
} from "@/lib/mock-data";

export default function HomePage() {
  return (
    <PublicLayout>
      <section className="relative min-h-[calc(100vh-5rem)] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1800&q=80"
          alt="Casa Lucia interior with warm bistro lighting"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="texture-overlay absolute inset-0" />
        <div className="page-shell relative flex min-h-[calc(100vh-5rem)] items-end py-14 md:items-center">
          <FadeIn className="max-w-3xl text-ivory" delay={0.1}>
            <p className="gold-script text-2xl">Modern trattoria, candlelit comfort</p>
            <h1 className="mt-4 text-6xl leading-none font-semibold tracking-tight md:text-8xl">
              {restaurantInfo.name}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-ivory/82 md:text-xl">
              {restaurantInfo.tagline}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/reservations"
                className="rounded-full bg-gold px-7 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-wine transition hover:bg-[#f1ba54]"
              >
                Reserve a Table
              </Link>
              <Link
                href="/menu"
                className="rounded-full border border-ivory/50 bg-[rgb(253_246_236_/_0.08)] px-7 py-3 text-sm uppercase tracking-[0.2em] text-ivory backdrop-blur transition hover:bg-[rgb(253_246_236_/_0.16)]"
              >
                Explore the Menu
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section-pad">
        <div className="page-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <FadeIn>
            <SectionHeading
              eyebrow="Our Story"
              title="A room built for long dinners and second pours."
              description={restaurantInfo.story}
            />
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="paper-panel overflow-hidden p-4">
              <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
                <div className="relative min-h-96 overflow-hidden rounded-[1.5rem]">
                  <Image
                    src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80"
                    alt="Moody dining room with refined details"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 60vw"
                  />
                </div>
                <div className="flex flex-col justify-between rounded-[1.5rem] bg-[linear-gradient(180deg,rgba(61,12,17,0.97),rgba(88,25,26,0.93))] p-6 text-ivory">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-ivory/64">
                      Signature Mood
                    </p>
                    <h3 className="mt-3 text-3xl font-semibold">
                      Velvet tones, brass light, and the scent of simmering tomato.
                    </h3>
                  </div>
                  <p className="text-sm leading-7 text-ivory/74">
                    Every section in this template is tuned for rich imagery,
                    tactile typography, and premium hospitality storytelling.
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="page-shell">
          <FadeIn>
            <SectionHeading
              eyebrow="Featured Dishes"
              title="Three plates designed to sell the room before the first bite."
              description="Editorial, sensory, and photogenic enough to anchor a high-end restaurant homepage."
            />
          </FadeIn>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {featuredDishes.map((dish, index) => (
              <FadeIn key={dish.name} delay={0.08 * index}>
                <article className="paper-panel overflow-hidden">
                  <div className="relative h-80">
                    <Image
                      src={dish.image}
                      alt={dish.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-3xl font-semibold">{dish.name}</h3>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {dish.description}
                    </p>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="page-shell">
          <FadeIn>
            <div className="overflow-hidden rounded-[2.2rem] bg-[linear-gradient(135deg,#3D0C11_0%,#6a1f22_55%,#8e3b2f_100%)] px-8 py-12 text-ivory shadow-[0_30px_80px_-35px_rgba(61,12,17,0.65)] md:px-12">
              <p className="gold-script text-2xl">Reserve your evening</p>
              <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div className="max-w-2xl">
                  <h2 className="text-5xl leading-none font-semibold">
                    Private celebrations, date nights, and unhurried dinners start here.
                  </h2>
                </div>
                <Link
                  href="/reservations"
                  className="inline-flex rounded-full bg-gold px-7 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-wine transition hover:bg-[#f1ba54]"
                >
                  Book Now
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="page-shell grid gap-6 lg:grid-cols-2">
          <FadeIn>
            <div className="paper-panel p-6 md:p-8">
              <p className="gold-script text-xl">Opening Hours</p>
              <h2 className="mt-2 text-4xl font-semibold">When to Join Us</h2>
              <div className="mt-6 space-y-3">
                {openingHours.map((entry) => (
                  <div
                    key={entry.day}
                    className="flex items-center justify-between gap-4 border-b border-border/50 py-3 text-sm last:border-b-0"
                  >
                    <span className="font-medium">{entry.day}</span>
                    <span className="text-muted-foreground">{entry.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="paper-panel p-6 md:p-8">
              <p className="gold-script text-xl">Location</p>
              <h2 className="mt-2 text-4xl font-semibold">In the Heart of the City</h2>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                {restaurantInfo.address[0]}
                <br />
                {restaurantInfo.address[1]}
              </p>
              <p className="mt-6 text-sm leading-7 text-muted-foreground">
                Two blocks from the theatre district, with valet-friendly pickup
                and a walkable late-night dining crowd.
              </p>
              <div className="mt-8 rounded-[1.5rem] bg-surface-strong p-5">
                <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                  Contact
                </p>
                <p className="mt-3 text-lg">{restaurantInfo.phone}</p>
                <p className="mt-1 text-sm text-muted-foreground">{restaurantInfo.email}</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </PublicLayout>
  );
}

