import { fireEvent, render, screen } from "@testing-library/react";
import BookingForm from "@/app/dashboard/booking-form";

test("the student must select a clinic slot before booking", () => {
  const onReserve = jest.fn();
  const slot = { id: 1, title: "General Checkup", description: "", slot_date: "2027-01-10 10:00", available: 1, capacity: 1 };
  render(<BookingForm slots={[slot]} selectedId={0} disabled={false} saving={false}
    error={null} onReserve={onReserve} reset={jest.fn()} />);
  const button = screen.getByRole("button", { name: "Book appointment" });
  fireEvent.click(button);
  expect(screen.getByRole("alert")).toHaveTextContent("Choose a clinic slot.");
  expect(onReserve).not.toHaveBeenCalled();
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "1" } });
  fireEvent.click(button);
  expect(onReserve).toHaveBeenCalledWith({ event: slot });
});
