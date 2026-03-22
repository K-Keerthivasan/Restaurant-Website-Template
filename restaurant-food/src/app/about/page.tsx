import Image from "next/image";
import { FadeIn } from "@/components/restaurant/fade-in";
import { PublicLayout } from "@/components/restaurant/public-layout";
import { SectionHeading } from "@/components/restaurant/section-heading";
import { restaurantInfo, teamMembers, restaurantValues } from "@/lib/mock-data";

export const metadata = {
  title: "About | Casa Lucia",
  description: "The story, people, and principles behind Casa Lucia.",
};

export default function AboutPage() {
  return (
    <PublicLayout>
      {/* Hero */}
      <section className="relative min-h-[52vh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1800&q=80"
          alt="Casa Lucia dining room ambiance"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="texture-overlay absolute inset-0" />
        <div className="page-shell relative flex min-h-[52vh] items-end py-14">
          <FadeIn className="max-w-2xl text-ivory" delay={0.1}>
            <p className="gold-script text-2xl">Our Story</p>
            <h1 className="mt-3 text-6xl font-semibold leading-none tracking-tight md:text-7xl">
              About Casa Lucia
            </h1>
            <p className="mt-5 text-lg leading-8 text-ivory/80">
              A neighbourhood table born from the belief that the best restaurants feel
              like home.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Story */}
      <section className="section-pad">
        <div className="page-shell grid gap-12 lg:grid-cols-2 lg:items-center">
          <FadeIn>
            <SectionHeading
              eyebrow="The Beginning"
              title="From a small kitchen to a beloved Toronto table."
              description={restaurantInfo.story}
            />
            <p className="mt-6 text-sm leading-8 text-muted-foreground">
              Opened in 2019, Casa Lucia was imagined as a love letter to the Italian
              trattoria — a place where the kitchen&apos;s rhythm is felt, not hidden.
              We seat 68 guests across our main floor and private nook, with a
              12-seat chef&apos;s bar for those who like to watch the craft up close.
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="paper-panel overflow-hidden">
              <div className="relative h-[420px]">
                <Image
                  src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1400&q=80"
                  alt="Fresh pasta being prepared in the kitchen"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="p-6">
                <p className="text-sm leading-7 text-muted-foreground">
                  Our pasta is rolled fresh each morning from stone-milled semolina
                  and 00 flour. We believe the process is part of the flavour.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Values */}
      <section className="section-pad bg-surface/60">
        <div className="page-shell">
          <FadeIn>
            <SectionHeading
              eyebrow="Our Principles"
              title="The values that shape every dish and every evening."
              align="center"
            />
          </FadeIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {restaurantValues.map((value, i) => (
              <FadeIn key={value.title} delay={0.07 * i}>
                <div className="paper-panel h-full p-7">
                  <div className="mb-4 h-1 w-10 rounded-full bg-gold" />
                  <h3 className="text-xl font-semibold">{value.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-pad">
        <div className="page-shell">
          <FadeIn>
            <SectionHeading
              eyebrow="The Team"
              title="The people who make every evening feel effortless."
              align="center"
            />
          </FadeIn>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {teamMembers.map((member, i) => (
              <FadeIn key={member.name} delay={0.09 * i}>
                <div className="paper-panel overflow-hidden">
                  <div className="relative h-72">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[rgb(61_12_17_/_0.7)] to-transparent" />
                    <div className="absolute bottom-0 p-5 text-ivory">
                      <p className="text-xs uppercase tracking-[0.22em] text-gold">
                        {member.role}
                      </p>
                      <h3 className="mt-1 text-2xl font-semibold">{member.name}</h3>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-sm leading-7 text-muted-foreground">{member.bio}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Awards / Milestones */}
      <section className="section-pad pt-0">
        <div className="page-shell">
          <FadeIn>
            <div className="overflow-hidden rounded-[2.2rem] bg-[linear-gradient(135deg,#3D0C11_0%,#6a1f22_55%,#8e3b2f_100%)] px-8 py-12 text-ivory shadow-[0_30px_80px_-35px_rgba(61,12,17,0.65)] md:px-12">
              <p className="gold-script text-2xl">Recognition</p>
              <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-snug md:text-5xl">
                Recognised by Toronto Life, Globe &amp; Mail, and OpenTable&apos;s
                Top 100 since 2021.
              </h2>
              <div className="mt-10 grid gap-6 sm:grid-cols-3">
                {[
                  { label: "OpenTable Top 100", year: "2021 – 2025" },
                  { label: "Toronto Life Best New Restaurant", year: "2020" },
                  { label: "Globe & Mail Critic's Pick", year: "2022 & 2023" },
                ].map((award) => (
                  <div
                    key={award.label}
                    className="rounded-2xl border border-ivory/20 bg-ivory/8 p-5 backdrop-blur"
                  >
                    <p className="text-xs uppercase tracking-[0.2em] text-gold">
                      {award.year}
                    </p>
                    <p className="mt-2 text-lg font-semibold">{award.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </PublicLayout>
  );
}
