"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import Appointments from "@/components/appointments";
import { requestJson } from "@/lib/client-api";
import type { ClinicSlot, Appointment } from "@/lib/types";
import BookingForm, { type BookingInput } from "./booking-form";

interface Props {
  userId: string;
  slots: ClinicSlot[] | null;
  selectedId: number;
}

export default function Dashboard({ userId, slots, selectedId }: Props) {
  const client = useQueryClient();
  const router = useRouter();
  const queryKey = ["appointments", userId];
  const bookings = useQuery({
    queryKey,
    queryFn: ({ signal }) => requestJson<Appointment[]>("/api/bookings/mine", { signal }),
  });
  const create = useMutation({
    mutationFn: ({ event }: BookingInput) =>
      requestJson<{ message: string; appointmentId: number }>("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slot_id: event.id }),
      }),
    async onMutate({ event }) {
      await client.cancelQueries({ queryKey });
      const previous = client.getQueryData<Appointment[]>(queryKey);
      const optimistic: Appointment = {
        id: -Date.now(),
        slot_id: event.id,
        slot_title: event.title,
        slot_date: event.slot_date,
        created_at: new Date().toISOString(),
        status: "pending",
        optimistic: true,
      };
      client.setQueryData(queryKey, [optimistic, ...(previous ?? [])]);
      return { previous, temporaryId: optimistic.id };
    },
    onError(_error, _input, context) {
      if (context) client.setQueryData(queryKey, context.previous);
    },
    onSuccess(data, _input, context) {
      client.setQueryData<Appointment[]>(queryKey, (rows) =>
        rows?.map((row) =>
          row.id === context.temporaryId
            ? { ...row, id: data.appointmentId, optimistic: false }
            : row,
        ),
      );
    },
    async onSettled() {
      router.refresh();
      await client.invalidateQueries({ queryKey });
    },
  });

  return (
    <div className="dashboard-grid">
      <section className="panel booking">
        <h2>New appointment</h2>
        {slots === null ? (
          <p role="alert" className="notice failure mt-5">
            Couldn’t load slots.{" "}
            <button onClick={() => router.refresh()} className="font-bold">
              Try again
            </button>
          </p>
        ) : slots.length === 0 ? (
          <p className="mt-5">No slots available.</p>
        ) : (
          <BookingForm
            slots={slots}
            selectedId={selectedId}
            key={selectedId}
            disabled={!bookings.data}
            saving={create.isPending}
            error={create.error}
            success={create.data?.message}
            onReserve={(input) => create.mutate(input)}
            reset={create.reset}
          />
        )}
      </section>
      <section className="min-w-0">
        <h2 className="mb-5">Appointment history</h2>
        <Appointments
          rows={bookings.data}
          error={bookings.error}
          retry={() => bookings.refetch()}
        />
      </section>
    </div>
  );
}
