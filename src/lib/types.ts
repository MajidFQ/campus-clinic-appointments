export type Role = "student" | "staff";

export interface ClinicSlot {
  id: number;
  title: string;
  description: string;
  slot_date: string;
  capacity: number;
  available: number;
}

export interface Catalogue {
  data: ClinicSlot[];
  meta: { page: number; limit: number; total: number; totalPages: number };
}

export type Status = "pending" | "confirmed" | "completed" | "cancelled";
export interface Appointment {
  id: number;
  slot_id: number;
  slot_title: string;
  slot_date: string;
  status: Status;
  created_at: string;
  student_name?: string;
  optimistic?: boolean;
}

export interface LoginResponse {
  accessToken: string;
  user: { id: number; name: string; email: string; role: Role };
}
