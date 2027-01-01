import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import QueryProvider from "@/components/query-provider";
import StaffAppointments from "./staff-appointments";

export const metadata = { title: "Staff desk" };

export default async function StaffPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");
  if (session.user.role !== "staff") redirect("/dashboard");

  return (
    <div className="wrap page staff-page">
      <div className="eyebrow">
        <span className="accent-line" />
        Staff desk
      </div>
      <h1>Manage appointments</h1>
      <p className="mt-3 mb-8">
        Confirm requests and mark attendance as completed. Cancelling an appointment releases its clinic slot.
      </p>
      <QueryProvider key={session.user.id}>
        <StaffAppointments />
      </QueryProvider>
    </div>
  );
}
