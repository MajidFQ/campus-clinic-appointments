import { ClipboardList, LoaderCircle, RotateCw } from "lucide-react";
import { eventDate } from "@/lib/date";
import type { Appointment } from "@/lib/types";

interface ListProps {
  rows?: Appointment[];
  error: Error | null;
  retry: () => void;
  actions?: (row: Appointment) => React.ReactNode;
}

export default function Appointments({ rows, error, retry, actions }: ListProps) {
  return (
    <div aria-live="polite">
      {error && (
        <div role="alert" className="notice failure mb-4">
          {error.message}
          <button className="flex items-center gap-2 mt-2 font-bold" onClick={retry}>
            <RotateCw size={15} />
            Try again
          </button>
        </div>
      )}
      {!rows && !error && (
        <div role="status" className="panel empty">
          <LoaderCircle className="animate-spin" />
          Loading appointments…
        </div>
      )}
      {rows?.length === 0 && (
        <div className="panel empty">
          <ClipboardList className="text-primary" size={34} />
          <h3>No appointments yet</h3>
          <p>
            {actions
              ? "Student requests will appear here."
              : "Select a clinic slot to make your first appointment."}
          </p>
        </div>
      )}
      {!!rows?.length && (
        <ul aria-label="Appointments" className="grid gap-4">
          {rows.map((row) => {
            const date = eventDate(row.slot_date);
            return (
              <li className="panel appointment" key={row.id}>
                <div className="flex flex-wrap justify-between items-start gap-2">
                  <h3>{row.slot_title}</h3>
                  <span className={`status ${row.status}`}>
                    {row.optimistic ? "Saving…" : row.status}
                  </span>
                </div>
                <p>
                  {date.full} · {date.time}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-3 mt-3">
                  <span className="text-sm text-muted">
                    {row.student_name && row.student_name + " · "}
                    {!row.optimistic && "Appointment #" + row.id}
                  </span>
                  {actions?.(row)}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
