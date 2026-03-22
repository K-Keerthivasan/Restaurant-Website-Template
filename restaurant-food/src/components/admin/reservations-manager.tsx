"use client";

import { useMemo, useState } from "react";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { reservations, type Reservation, type ReservationStatus } from "@/lib/mock-data";

type ViewMode = "calendar" | "list";

const statusTone: Record<ReservationStatus, string> = {
  pending: "bg-[#ead7bb] text-[#3D0C11]",
  confirmed: "bg-[#d8ead2] text-[#23411f]",
  cancelled: "bg-[#f4d2cf] text-[#6b1f17]",
  "no-show": "bg-[#d8d4d2] text-[#443c38]",
};

export function ReservationsManager() {
  const [view, setView] = useState<ViewMode>("calendar");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date("2026-03-21"));
  const [selectedReservation, setSelectedReservation] = useState<Reservation>(reservations[0]);

  const filteredReservations = useMemo(() => {
    if (!selectedDate) {
      return reservations;
    }

    return reservations.filter(
      (reservation) => reservation.date === format(selectedDate, "yyyy-MM-dd")
    );
  }, [selectedDate]);

  return (
    <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
      <section className="paper-panel p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">
              Reservation Control
            </p>
            <h2 className="mt-2 text-3xl font-semibold">Bookings</h2>
          </div>
          <div className="flex rounded-full border border-border/70 p-1">
            {(["calendar", "list"] as ViewMode[]).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setView(mode)}
                className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.18em] transition ${
                  view === mode ? "bg-wine text-ivory" : "text-muted-foreground"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>
        {view === "calendar" ? (
          <div className="mt-6 rounded-[1.5rem] border border-border/70 bg-card/80 p-3">
            <Calendar mode="single" selected={selectedDate} onSelect={setSelectedDate} />
          </div>
        ) : null}
        <div className="mt-6 space-y-3">
          {filteredReservations.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border/70 px-4 py-6 text-sm text-muted-foreground">
              No bookings for {selectedDate ? format(selectedDate, "MMMM d, yyyy") : "this day"}.
            </div>
          ) : (
            filteredReservations.map((reservation) => (
              <button
                key={reservation.id}
                type="button"
                onClick={() => setSelectedReservation(reservation)}
                className="w-full rounded-2xl border border-border/60 bg-surface px-4 py-4 text-left transition hover:border-gold"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold">{reservation.guestName}</p>
                    <p className="text-sm text-muted-foreground">
                      {reservation.date} • {reservation.time} • {reservation.partySize} guests
                    </p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs uppercase tracking-[0.18em] ${statusTone[reservation.status]}`}>
                    {reservation.status}
                  </span>
                </div>
              </button>
            ))
          )}
        </div>
      </section>
      <section className="paper-panel p-6">
        <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">
          Booking Details
        </p>
        <h2 className="mt-2 text-3xl font-semibold">{selectedReservation.guestName}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <Detail label="Reservation ID" value={selectedReservation.id} />
          <Detail label="Status" value={selectedReservation.status} />
          <Detail label="Date" value={selectedReservation.date} />
          <Detail label="Time" value={selectedReservation.time} />
          <Detail label="Party Size" value={`${selectedReservation.partySize} guests`} />
          <Detail label="Table" value={selectedReservation.table} />
          <Detail label="Email" value={selectedReservation.email} />
          <Detail label="Phone" value={selectedReservation.phone} />
        </div>
        <div className="mt-6 rounded-[1.5rem] border border-border/70 bg-surface p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Special Requests
          </p>
          <p className="mt-3 text-sm leading-7">{selectedReservation.specialRequests}</p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button className="rounded-full px-5 uppercase tracking-[0.18em]">Confirm</Button>
          <Button variant="outline" className="rounded-full px-5 uppercase tracking-[0.18em]">
            Cancel
          </Button>
          <Button variant="secondary" className="rounded-full px-5 uppercase tracking-[0.18em]">
            No-Show
          </Button>
        </div>
      </section>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1.5rem] border border-border/70 bg-card/70 p-4">
      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</p>
      <p className="mt-2 text-base font-medium">{value}</p>
    </div>
  );
}

