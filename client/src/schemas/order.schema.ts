import { z } from "zod";
import { PACKAGE_TYPES } from "../types/order.types";

const PHONE_REGEX = /^[+]?[\d\s()-]{7,15}$/;

export const createOrderSchema = z.object({
  pickupAddress: z
    .string()
    .trim()
    .min(5, "Pickup address must be at least 5 characters")
    .max(250, "Pickup address is too long"),
  pickupContactName: z
    .string()
    .trim()
    .min(2, "Pickup contact name must be at least 2 characters")
    .max(100, "Pickup contact name is too long"),
  pickupContactPhone: z
    .string()
    .trim()
    .regex(PHONE_REGEX, "Enter a valid phone number (7-15 digits)"),
  deliveryAddress: z
    .string()
    .trim()
    .min(5, "Delivery address must be at least 5 characters")
    .max(250, "Delivery address is too long"),
  recipientName: z
    .string()
    .trim()
    .min(2, "Recipient name must be at least 2 characters")
    .max(100, "Recipient name is too long"),
  recipientPhone: z
    .string()
    .trim()
    .regex(PHONE_REGEX, "Enter a valid phone number (7-15 digits)"),
  packageType: z.enum(PACKAGE_TYPES, {
    message: "Please select a package type",
  }),
  packageDescription: z
    .string()
    .trim()
    .min(3, "Package description must be at least 3 characters")
    .max(500, "Package description cannot exceed 500 characters"),
  weight: z
    .string()
    .trim()
    .optional()
    .refine(
      (val) =>
        !val || (!Number.isNaN(Number(val)) && Number(val) > 0 && Number(val) <= 10000),
      "Weight must be a positive number (up to 10,000 kg)"
    ),
});

export type CreateOrderFormValues = z.infer<typeof createOrderSchema>;
