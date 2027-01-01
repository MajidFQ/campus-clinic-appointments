import { render, screen } from "@testing-library/react";
import SlotCard from "@/components/slot-card";

test("the slot card shows availability and links to the slot", () => {
  const slot = { id: 1, title: "General Checkup", description: "", slot_date: "2027-01-10 10:00", available: 1, capacity: 1 };
  const { rerender } = render(<SlotCard event={slot} />);
  expect(screen.getByRole("link")).toHaveAttribute("href", "/resources/1");
  expect(screen.getByText("Available")).toBeVisible();
  rerender(<SlotCard event={{ ...slot, available: 0 }} />);
  expect(screen.getByText("Slot taken")).toBeVisible();
});
