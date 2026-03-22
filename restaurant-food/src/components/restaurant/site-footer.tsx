import Link from "next/link";
import { restaurantInfo } from "@/lib/mock-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/50 bg-[color:rgb(61_12_17_/_0.96)] text-ivory">
      <div className="page-shell grid gap-10 py-12 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <p className="gold-script text-xl">La dolce sera</p>
          <h2 className="mt-2 text-4xl font-semibold">{restaurantInfo.name}</h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-ivory/72">
            A premium restaurant website starter for K2 Digital Media, built to
            feel intimate, elegant, and genuinely appetite-inducing from first load.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold">Visit</h3>
          <p className="mt-4 text-sm leading-7 text-ivory/72">
            {restaurantInfo.address[0]}
            <br />
            {restaurantInfo.address[1]}
            <br />
            {restaurantInfo.phone}
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold">Explore</h3>
          <div className="mt-4 flex flex-col gap-3 text-sm text-ivory/72">
            <Link href="/menu" className="transition-colors hover:text-gold">
              Seasonal Menu
            </Link>
            <Link href="/order" className="transition-colors hover:text-gold">
              Order Online
            </Link>
            <Link href="/reservations" className="transition-colors hover:text-gold">
              Reservations
            </Link>
            <Link href="/gallery" className="transition-colors hover:text-gold">
              Gallery
            </Link>
            <Link href="/about" className="transition-colors hover:text-gold">
              About Us
            </Link>
            <Link href="/contact" className="transition-colors hover:text-gold">
              Contact
            </Link>
            <Link href="/admin" className="transition-colors hover:text-gold">
              Admin Console
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
