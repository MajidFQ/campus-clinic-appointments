import Link from "next/link";
import { ArrowRight, CalendarSearch, CircleCheckBig, Ticket, Tickets } from "lucide-react";
import CampusTicket from "@/components/campus-ticket";

export const dynamic = "force-static";

const steps = [
  {
    icon: CalendarSearch,
    title: "Find a clinic slot",
    text: "Search upcoming campus clinic appointments.",
  },
  {
    icon: Ticket,
    title: "Book an appointment",
    text: "Sign in and choose a clinic slot.",
  },
  {
    icon: CircleCheckBig,
    title: "Track your appointment",
    text: "Check your dashboard for appointment updates.",
  },
];

export default function Home() {
  return (
    <>
      <section className="wrap hero">
        <div>
          <div className="eyebrow">
            <span className="accent-line" />
            COMSATS University Islamabad
          </div>
          <h1>
            Campus clinic bookings,
            <br />
            <em>
              made simple.
              <svg aria-hidden="true" viewBox="0 0 320 20" preserveAspectRatio="none">
                <path
                  fill="currentColor"
                  d="M1 16Q112 -8 309 7Q325 9 316 13Q151 4 6 20Q-1 20 1 16"
                />
              </svg>
            </em>
          </h1>
          <p>
            Find an available clinic slot and track your appointment in one place.
          </p>
          <div className="hero-links flex flex-wrap gap-3">
            <Link className="btn btn-primary" href="/resources">
              Find a clinic slot <ArrowRight size={19} />
            </Link>
            <Link className="btn btn-outline" href="/dashboard">
              <Tickets size={19} /> My appointments
            </Link>
          </div>
        </div>
        <CampusTicket />
      </section>
      <section className="how">
        <div className="wrap">
          <h2>How it works</h2>
          <ol className="grid md:grid-cols-3 gap-7 md:gap-10">
            {steps.map(({ icon: Icon, title, text }, index) => (
              <li key={title} className="flex gap-4">
                <span className={`step-icon tone-${index}`}>
                  <Icon aria-hidden="true" size={26} strokeWidth={1.9} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
