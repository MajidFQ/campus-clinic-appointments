import Link from "next/link";
import { ArrowRight, TicketX } from "lucide-react";

export default function NotFound() {
  return (
    <div className="wrap page message-page">
      <TicketX size={52} className="text-primary" />
      <div className="eyebrow">Error 404</div>
      <h1>Page not found</h1>
      <p>This clinic slot or page doesn’t exist. Explore the catalogue to find another clinic slot.</p>
      <Link className="btn btn-primary" href="/resources">
        Explore slots <ArrowRight size={18} />
      </Link>
    </div>
  );
}
