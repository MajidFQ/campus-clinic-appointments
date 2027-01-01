import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { listSlots } from "@/lib/api";
import QueryProvider from "@/components/query-provider";
import Dashboard from "./dashboard";

export const metadata = { title: "My appointments" };

async function eventOptions() {
  const { data, meta } = await listSlots("", 1, 100);
  for (let page = 2; page <= meta.totalPages; page++) {
    data.push(...(await listSlots("", page, 100)).data);
  }
  return data;
}

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ event?: string }>;
}) {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");
  if (session.user.role !== "student") redirect("/staff");
  const { event } = await searchParams;
  const options = await eventOptions().catch(() => null);
  return (
    <div className="wrap page">
      <div className="eyebrow">
        <span className="accent-line" />
        Student dashboard
      </div>
      <h1>My appointments</h1>
      <QueryProvider key={session.user.id}>
        <Dashboard slots={options} selectedId={Number(event)} userId={session.user.id} />
      </QueryProvider>
    </div>
  );
}
