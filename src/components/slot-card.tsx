import { ArrowUpRight, Clock3, Users } from "lucide-react";
import Link from "next/link";
import { eventDate } from "@/lib/date";
import type { ClinicSlot } from "@/lib/types";

export function DateBlock({ event }: { event: ClinicSlot }) {
  const date = eventDate(event.slot_date);
  return (
    <span className={`date-block tone-${(event.id - 1) % 3}`}>
      <span>{date.month}</span>
      {date.day}
    </span>
  );
}

export function Availability({ event }: { event: ClinicSlot }) {
  return (
    <span className={`availability ${event.available === 0 ? "sold" : ""}`}>
      <Users size={16} aria-hidden="true" />
      {event.available === 0
        ? "Slot taken"
        : "Available"}
    </span>
  );
}

export default function SlotCard({ event }: { event: ClinicSlot }) {
  const date = eventDate(event.slot_date);
  return (
    <Link className="panel slot-card flex flex-col" href={`/resources/${event.id}`}>
      <div className="flex justify-between items-start">
        <DateBlock event={event} />
        <ArrowUpRight size={23} />
      </div>
      <h2>{event.title}</h2>
      <p className="slot-time">
        <Clock3 size={15} />
        {date.full} · {date.time}
      </p>
      <p className="mb-5 line-clamp-2">{event.description}</p>
      <div className="mt-auto border-t border-line pt-4">
        <Availability event={event} />
      </div>
    </Link>
  );
}
