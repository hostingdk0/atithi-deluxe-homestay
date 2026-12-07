"use client";

import { Minus, Plus } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { roomOptions, type RoomOption } from "@/config/site";
import {
  availabilityMessage,
  formatIndianDate,
  todayIsoDate,
  whatsappUrl,
} from "@/lib/links";

export function BookingEnquiryForm() {
  const [minDate, setMinDate] = useState("");
  const [visitDate, setVisitDate] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [room, setRoom] = useState<RoomOption>("Any Room");
  const [error, setError] = useState("");

  useEffect(() => {
    setMinDate(todayIsoDate());
  }, []);

  const total = adults + children;
  const formattedDate = useMemo(
    () => (visitDate ? formatIndianDate(visitDate) : ""),
    [visitDate],
  );

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!visitDate) {
      setError("Please choose a visit date.");
      return;
    }
    if (visitDate < minDate) {
      setError("Visit date cannot be in the past.");
      return;
    }
    setError("");
    const message = availabilityMessage({
      visitDate: formattedDate,
      adults,
      children,
      room,
    });
    const url = whatsappUrl(message);
    const popup = window.open(url, "_blank", "noopener,noreferrer");
    if (!popup) window.location.assign(url);
  }

  return (
    <form
      onSubmit={submit}
      className="rounded-[28px] bg-cream p-5 shadow-[0_24px_60px_rgba(25,27,30,0.22)] sm:p-7"
    >
      <p className="font-display text-2xl font-semibold text-charcoal sm:text-[1.75rem]">
        Book Your Stay
      </p>
      <p className="mt-1 text-sm text-muted">
        Send us your travel details to check room availability.
      </p>

      <label className="mt-6 block text-sm font-medium text-charcoal">
        Visit Date
        <input
          type="date"
          required
          lang="en-IN"
          min={minDate}
          value={visitDate}
          onChange={(event) => setVisitDate(event.target.value)}
          className="field-input mt-2 w-full rounded-2xl bg-white px-4 py-3 text-ink"
        />
      </label>
      {formattedDate ? (
        <p className="mt-1 text-xs text-muted">Selected date: {formattedDate}</p>
      ) : null}

      <div className="mt-5 grid grid-cols-2 gap-3">
        <NumberField
          label="Adults"
          value={adults}
          min={1}
          onChange={setAdults}
        />
        <NumberField
          label="Children"
          value={children}
          min={0}
          onChange={setChildren}
        />
      </div>

      <label className="mt-5 block text-sm font-medium text-charcoal">
        Preferred Room
        <select
          value={room}
          onChange={(event) => setRoom(event.target.value as RoomOption)}
          className="field-input mt-2 w-full rounded-2xl bg-white px-4 py-3 text-ink"
        >
          {roomOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>

      <p className="mt-4 text-sm font-medium text-charcoal">
        Total guests: <span className="text-orange">{total}</span>
      </p>
      {error ? (
        <p className="mt-2 text-sm text-orange" role="alert">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        className="btn-primary mt-5 w-full px-5 py-3.5 text-sm"
      >
        <WhatsAppIcon />
        Check Availability
      </button>
    </form>
  );
}

function NumberField({
  label,
  value,
  min,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  onChange: (value: number) => void;
}) {
  return (
    <div>
      <p className="text-sm font-medium text-charcoal">{label}</p>
      <div className="mt-2 flex items-center justify-between rounded-2xl border border-line bg-white px-2 py-1.5 transition focus-within:border-orange focus-within:shadow-[0_0_0_3px_rgba(255,101,0,0.16)]">
        <button
          type="button"
          aria-label={`Decrease ${label}`}
          className="count-btn grid h-9 w-9 place-items-center rounded-full text-charcoal"
          onClick={() => onChange(Math.max(min, value - 1))}
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="min-w-6 text-center text-base font-semibold text-charcoal">
          {value}
        </span>
        <button
          type="button"
          aria-label={`Increase ${label}`}
          className="count-btn grid h-9 w-9 place-items-center rounded-full text-charcoal"
          onClick={() => onChange(value + 1)}
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
