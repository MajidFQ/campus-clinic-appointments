"use client";

import { Ticket } from "lucide-react";
import { useState, type FormEvent } from "react";
import { ApiError } from "@/lib/client-api";
import type { ClinicSlot } from "@/lib/types";

export interface BookingInput {
  event: ClinicSlot;
}

interface BookingFormProps {
  slots: ClinicSlot[];
  selectedId: number;
  disabled: boolean;
  saving: boolean;
  error: Error | null;
  success?: string;
  onReserve: (input: BookingInput) => void;
  reset: () => void;
}

export default function BookingForm({
  slots,
  selectedId,
  disabled,
  saving,
  error,
  success,
  onReserve,
  reset,
}: BookingFormProps) {
  const [id, setId] = useState(slots.find((event) => event.id === selectedId)?.id ?? 0);
  const [validation, setValidation] = useState("");
  const selected = slots.find((event) => event.id === id);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!selected) return setValidation("Choose a clinic slot.");
    setValidation("");
    onReserve({ event: selected });
  }
  const conflict = error instanceof ApiError && error.status === 409;
  const invalid = error instanceof ApiError && error.status === 422;
  return (
    <form
      noValidate
      className="form"
      onSubmit={submit}
      onChange={() => {
        setValidation("");
        reset();
      }}
    >
      <label>
        Clinic slot
        <select
          name="event"
          value={id}
          disabled={saving}
          required
          onChange={(e) => setId(Number(e.target.value))}
        >
          <option value="0">Choose a clinic slot</option>
          {slots.map((event) => (
            <option value={event.id} key={event.id}>
              {event.title}
            </option>
          ))}
        </select>
      </label>
      {selected && (
        <p className="text-sm -mt-3">{selected.available ? "Available" : "Slot taken"}</p>
      )}
      {(validation || error) && (
        <div className="notice failure" role="alert">
          {conflict && <strong>Appointment conflict</strong>}
          {invalid && <strong>Check your appointment</strong>}
          <span>{validation || error?.message}</span>
        </div>
      )}
      {success && (
        <p role="status" className="notice success">
          {success}
        </p>
      )}
      <button className="btn btn-primary" disabled={disabled || saving}>
        <Ticket size={18} />
        {saving ? "Booking…" : "Book appointment"}
      </button>
    </form>
  );
}
