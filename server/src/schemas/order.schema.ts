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
    .regex(PHONE_REGEX, "Enter a valid pickup phone number"),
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
    .regex(PHONE_REGEX, "Enter a valid recipient phone number"),
  packageType: z.enum(PACKAGE_TYPES, {
    message: "Please select a valid package type",
  }),
  packageDescription: z
    .string()
    .trim()
    .min(3, "Package description must be at least 3 characters")
    .max(500, "Package description cannot exceed 500 characters"),
  weight: z
    .number({ message: "Weight must be a valid number" })
    .positive("Weight must be greater than 0")
    .max(10000, "Weight cannot exceed 10,000 kg")
    .optional(),
});
