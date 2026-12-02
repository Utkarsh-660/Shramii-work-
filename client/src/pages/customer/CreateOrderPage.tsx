import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import {
  createOrderSchema,
  type CreateOrderFormValues,
} from "../../schemas/order.schema";
import { createOrderApi } from "../../services/orderApi";
import { PACKAGE_TYPES, type Order } from "../../types/order.types";

export default function CreateOrderPage() {
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateOrderFormValues>({
    resolver: zodResolver(createOrderSchema),
    defaultValues: {
      packageType: "Documents",
    },
  });

  const onSubmit = async (values: CreateOrderFormValues) => {
    setSubmitError(null);
    setCreatedOrder(null);
    try {
      const weightValue = values.weight?.trim()
        ? Number(values.weight)
        : undefined;

      const response = await createOrderApi({
        pickupAddress: values.pickupAddress,
        pickupContactName: values.pickupContactName,
        pickupContactPhone: values.pickupContactPhone,
        deliveryAddress: values.deliveryAddress,
        recipientName: values.recipientName,
        recipientPhone: values.recipientPhone,
        packageType: values.packageType,
        packageDescription: values.packageDescription,
        ...(weightValue !== undefined ? { weight: weightValue } : {}),
      });

      setCreatedOrder(response.order);
      reset({ packageType: "Documents" });
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Failed to create order"
      );
    }
  };

  const inputClass =
    "w-full rounded-lg border border-[#D9D4CB] bg-white px-4 py-2.5 text-sm text-[#1C1B19] placeholder:text-[#9A948A] outline-none transition focus:border-[#1C1B19] focus:ring-2 focus:ring-[#1C1B19]/10";

  return (
    <section className="mx-auto max-w-3xl border border-[#1C1B19]/15 bg-[#FBF7F2] p-6 sm:p-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#5C574F]">
            New Delivery Request
          </p>
          <h1 className="mt-2 font-serif text-3xl text-[#1C1B19]">
            Create Package Order
          </h1>
        </div>
        <Link
          to="/customer/orders"
          className="border border-[#1C1B19]/25 px-4 py-2 text-xs font-medium text-[#1C1B19] transition-colors hover:border-[#1C1B19]"
        >
          View My Orders
        </Link>
      </div>

      {submitError && (
        <p className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {submitError}
        </p>
      )}

      {createdOrder && (
        <div className="mt-6 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          <p className="font-medium">
            Order {createdOrder.id} created with status {createdOrder.status}.
          </p>
          <Link
            to={`/customer/orders/${createdOrder.id}`}
            className="mt-1 inline-block font-medium underline underline-offset-4"
          >
            View order details
          </Link>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-8" noValidate>
        {/* Pickup Details */}
        <fieldset className="space-y-4">
          <legend className="text-sm font-semibold uppercase tracking-wider text-[#41594A]">
            Pickup Details
          </legend>
          <div>
            <label htmlFor="pickupAddress" className="mb-1.5 block text-sm font-medium">
              Pickup Address
            </label>
            <input
              id="pickupAddress"
              type="text"
              placeholder="123 MG Road, Bengaluru"
              className={inputClass}
              {...register("pickupAddress")}
            />
            {errors.pickupAddress && (
              <p className="mt-1 text-xs text-red-600">{errors.pickupAddress.message}</p>
            )}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="pickupContactName" className="mb-1.5 block text-sm font-medium">
                Pickup Contact Name
              </label>
              <input
                id="pickupContactName"
                type="text"
                placeholder="Sender name"
                className={inputClass}
                {...register("pickupContactName")}
              />
              {errors.pickupContactName && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.pickupContactName.message}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="pickupContactPhone" className="mb-1.5 block text-sm font-medium">
                Pickup Contact Phone
              </label>
              <input
                id="pickupContactPhone"
                type="tel"
                placeholder="+91 9876543210"
                className={inputClass}
                {...register("pickupContactPhone")}
              />
              {errors.pickupContactPhone && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.pickupContactPhone.message}
                </p>
              )}
            </div>
          </div>
        </fieldset>

        <hr className="border-[#1C1B19]/15" />

        {/* Delivery Details */}
        <fieldset className="space-y-4">
          <legend className="text-sm font-semibold uppercase tracking-wider text-[#41594A]">
            Delivery Details
          </legend>
          <div>
            <label htmlFor="deliveryAddress" className="mb-1.5 block text-sm font-medium">
              Delivery Address
            </label>
            <input
              id="deliveryAddress"
              type="text"
              placeholder="45 Indiranagar, Bengaluru"
              className={inputClass}
              {...register("deliveryAddress")}
            />
            {errors.deliveryAddress && (
              <p className="mt-1 text-xs text-red-600">{errors.deliveryAddress.message}</p>
            )}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="recipientName" className="mb-1.5 block text-sm font-medium">
                Recipient Name
              </label>
              <input
                id="recipientName"
                type="text"
                placeholder="Recipient name"
                className={inputClass}
                {...register("recipientName")}
              />
              {errors.recipientName && (
                <p className="mt-1 text-xs text-red-600">{errors.recipientName.message}</p>
              )}
            </div>
            <div>
              <label htmlFor="recipientPhone" className="mb-1.5 block text-sm font-medium">
                Recipient Phone
              </label>
              <input
                id="recipientPhone"
                type="tel"
                placeholder="+91 9123456780"
                className={inputClass}
                {...register("recipientPhone")}
              />
              {errors.recipientPhone && (
                <p className="mt-1 text-xs text-red-600">{errors.recipientPhone.message}</p>
              )}
            </div>
          </div>
        </fieldset>

        <hr className="border-[#1C1B19]/15" />

        {/* Package Details */}
        <fieldset className="space-y-4">
          <legend className="text-sm font-semibold uppercase tracking-wider text-[#41594A]">
            Package Details
          </legend>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="packageType" className="mb-1.5 block text-sm font-medium">
                Package Type
              </label>
              <select
                id="packageType"
                className={inputClass}
                {...register("packageType")}
              >
                {PACKAGE_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              {errors.packageType && (
                <p className="mt-1 text-xs text-red-600">{errors.packageType.message}</p>
              )}
            </div>
            <div>
              <label htmlFor="weight" className="mb-1.5 block text-sm font-medium">
                Approximate Weight (kg, optional)
              </label>
              <input
                id="weight"
                type="number"
                step="0.1"
                min="0"
                placeholder="e.g. 2.5"
                className={inputClass}
                {...register("weight")}
              />
              {errors.weight && (
                <p className="mt-1 text-xs text-red-600">{errors.weight.message}</p>
              )}
            </div>
          </div>
          <div>
            <label htmlFor="packageDescription" className="mb-1.5 block text-sm font-medium">
              Package Description
            </label>
            <textarea
              id="packageDescription"
              rows={3}
              placeholder="Describe contents and any handling instructions..."
              className={inputClass}
              {...register("packageDescription")}
            />
            {errors.packageDescription && (
              <p className="mt-1 text-xs text-red-600">
                {errors.packageDescription.message}
              </p>
            )}
          </div>
        </fieldset>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-[#1C1B19] px-6 py-3 text-sm font-medium text-[#F7F0E8] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {isSubmitting ? "Submitting Order..." : "Create Delivery Order"}
        </button>
      </form>
    </section>
  );
}
