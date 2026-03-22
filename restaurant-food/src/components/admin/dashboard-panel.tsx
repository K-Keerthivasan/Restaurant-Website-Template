"use client";

import { useEffect, useState } from "react";
import { getTodaysReservations, getWeeklyBookingTotal, kitchenQueue } from "@/lib/mock-data";

export function DashboardPanel() {
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPulse((value) => (value + 1) % kitchenQueue.length);
    }, 1800);

    return () => window.clearInterval(timer);
  }, []);

  const todaysReservations = getTodaysReservations();
  const weeklyTotal = getWeeklyBookingTotal();

  return (
    <div className="grid gap-6">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="paper-panel p-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">
                Saturday, March 21, 2026
              </p>
              <h2 className="mt-2 text-3xl font-semibold">Today&apos;s Reservations</h2>
            </div>
            <div className="rounded-2xl bg-gold/14 px-4 py-3 text-right">
              <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                This Week
              </p>
              <p className="text-3xl font-semibold">{weeklyTotal}</p>
            </div>
          </div>
          <div className="mt-6 space-y-3">
            {todaysReservations.map((reservation) => (
              <div
                key={reservation.id}
                className="grid gap-3 rounded-2xl border border-border/60 bg-surface px-4 py-4 md:grid-cols-[1fr_auto_auto]"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <p className="text-lg font-semibold">{reservation.guestName}</p>
                    <span className="rounded-full bg-gold/12 px-2.5 py-1 text-xs uppercase tracking-[0.18em] text-wine">
                      {reservation.status}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {reservation.partySize} guests • Table {reservation.table} • {reservation.specialRequests}
                  </p>
                </div>
                <div className="text-sm text-muted-foreground">{reservation.time}</div>
                <div className="text-sm text-muted-foreground">{reservation.phone}</div>
              </div>
            ))}
          </div>
        </section>
        <section className="paper-panel overflow-hidden">
          <div className="border-b border-border/60 bg-[color:rgb(61_12_17_/_0.96)] px-6 py-5 text-ivory">
            <p className="text-xs uppercase tracking-[0.28em] text-ivory/65">
              Live-Style Kitchen Queue
            </p>
            <h2 className="mt-2 text-3xl font-semibold">Pass Watch</h2>
          </div>
          <div className="space-y-3 p-6">
            {kitchenQueue.map((ticket, index) => (
              <div
                key={ticket.id}
                className={`rounded-2xl border px-4 py-4 transition ${
                  index === pulse
                    ? "border-gold bg-gold/12 shadow-[0_0_0_1px_rgba(232,168,56,0.2)]"
                    : "border-border/60 bg-card"
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
                      {ticket.id} • {ticket.course}
                    </p>
                    <h3 className="mt-1 text-xl font-semibold">{ticket.item}</h3>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">{ticket.table}</p>
                    <p className="text-lg font-semibold">{ticket.eta}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}


