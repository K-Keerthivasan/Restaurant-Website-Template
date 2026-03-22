"use client";

import { useState } from "react";
import DatePicker from "react-datepicker";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const serviceTimes = [
  "5:00 PM",
  "5:30 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
  "8:30 PM",
  "9:00 PM",
];

export function ReservationForm() {
  const [date, setDate] = useState<Date | null>(new Date("2026-03-21T18:00:00"));
  const [time, setTime] = useState("7:00 PM");
  const [partySize, setPartySize] = useState("2");
  const [confirmed, setConfirmed] = useState<string | null>(null);

  return (
    <div className="paper-panel overflow-hidden">
      <div className="grid gap-0 lg:grid-cols-[1.2fr_0.8fr]">
        <form
          className="space-y-6 p-6 md:p-8"
          onSubmit={(event) => {
            event.preventDefault();
            const formattedDate = date ? format(date, "EEEE, MMMM d") : "your selected date";
            setConfirmed(`Reservation request received for ${formattedDate} at ${time} for ${partySize} guests.`);
          }}
        >
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="reservation-date">Date</Label>
              <DatePicker
                id="reservation-date"
                selected={date}
                onChange={(selectedDate: Date | null) => setDate(selectedDate)}
                minDate={new Date("2026-03-21")}
                className="h-12 w-full rounded-xl border border-input bg-transparent px-4 text-sm outline-none transition focus:border-ring focus:ring-3 focus:ring-ring/40"
                dateFormat="MMMM d, yyyy"
              />
            </div>
            <div className="space-y-2">
              <Label>Time</Label>
              <Select value={time} onValueChange={setTime}>
                <SelectTrigger className="h-12 w-full rounded-xl px-4">
                  <SelectValue placeholder="Choose a seating time" />
                </SelectTrigger>
                <SelectContent>
                  {serviceTimes.map((slot) => (
                    <SelectItem key={slot} value={slot}>
                      {slot}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Party Size</Label>
              <Select value={partySize} onValueChange={setPartySize}>
                <SelectTrigger className="h-12 w-full rounded-xl px-4">
                  <SelectValue placeholder="Guests" />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 10 }, (_, index) => String(index + 1)).map((size) => (
                    <SelectItem key={size} value={size}>
                      {size} {size === "1" ? "guest" : "guests"}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" required className="h-12 rounded-xl px-4" placeholder="Lucia Moretti" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" required className="h-12 rounded-xl px-4" placeholder="you@example.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" required className="h-12 rounded-xl px-4" placeholder="(416) 555-0100" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="requests">Special Requests</Label>
            <textarea
              id="requests"
              className="min-h-32 w-full rounded-2xl border border-input bg-transparent px-4 py-3 text-sm outline-none transition focus:border-ring focus:ring-3 focus:ring-ring/40"
              placeholder="Dietary notes, celebration details, seating preferences..."
            />
          </div>
          <Button size="lg" type="submit" className="h-12 rounded-full px-8 text-sm uppercase tracking-[0.2em]">
            Request Reservation
          </Button>
          {confirmed ? (
            <p className="rounded-2xl border border-gold/50 bg-gold/10 px-4 py-3 text-sm text-foreground">
              {confirmed}
            </p>
          ) : null}
        </form>
        <div className="bg-[color:rgb(61_12_17_/_0.96)] p-6 text-ivory md:p-8">
          <p className="gold-script text-lg">Aperitivo to last course</p>
          <h3 className="mt-2 text-4xl font-semibold">Dining Notes</h3>
          <div className="mt-8 space-y-6 text-sm leading-7 text-ivory/74">
            <p>
              Reservations are held for 15 minutes. For parties of 7+, the team may
              follow up to confirm menu preferences and pacing.
            </p>
            <p>
              We gladly accommodate vegetarian, gluten-free, and dairy-free guests
              with advance notice.
            </p>
            <p>
              For private dinner inquiries, email <span className="text-gold">events@casalucia.ca</span>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}


