import type { OrderStatus } from "../types/order.types";

const STEPS: { status: OrderStatus; label: string; hint: string }[] = [
  { status: "PENDING", label: "Pending", hint: "Order created" },
  { status: "ASSIGNED", label: "Assigned", hint: "Delivery agent assigned" },
  { status: "PICKED_UP", label: "Picked up", hint: "Agent collected the package" },
  { status: "IN_TRANSIT", label: "In transit", hint: "Package is on its way" },
  { status: "DELIVERED", label: "Delivered", hint: "Package reached the recipient" },
];

export default function StatusTimeline({ status }: { status: OrderStatus }) {
  if (status === "CANCELLED") {
    return <p className="text-sm text-red-700">This order was cancelled.</p>;
  }
  const current = STEPS.findIndex((s) => s.status === status);

  return (
    <ol className="space-y-4">
      {STEPS.map((step, i) => {
        const done = i <= current;
        return (
          <li key={step.status} className="flex items-start gap-3">
            <span
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[10px] ${
                done
                  ? "border-[#41594A] bg-[#41594A] text-white"
                  : "border-[#1C1B19]/25 text-transparent"
              }`}
            >
              ✓
            </span>
            <div>
              <p
                className={`text-sm ${
                  i === current
                    ? "font-semibold text-[#1C1B19]"
                    : done
                      ? "text-[#1C1B19]"
                      : "text-[#4A4640]/60"
                }`}
              >
                {step.label}
              </p>
              <p className="text-xs text-[#4A4640]/80">{step.hint}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
